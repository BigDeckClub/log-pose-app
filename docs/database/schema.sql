-- Log Pose Bar Crawl App - PostgreSQL Database Schema
-- This schema serves as a reference for data modeling
-- The production app uses Firebase Firestore

-- ============================================================
-- USERS AND AUTHENTICATION
-- ============================================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    firebase_uid VARCHAR(128) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    avatar_url TEXT,
    phone_number VARCHAR(20),
    date_of_birth DATE NOT NULL,
    is_age_verified BOOLEAN DEFAULT FALSE,
    
    -- Gamification
    pirate_rank VARCHAR(50) DEFAULT 'Cabin Boy',
    total_berries INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    experience_points INTEGER DEFAULT 0,
    
    -- Stats
    total_checkins INTEGER DEFAULT 0,
    total_bars_visited INTEGER DEFAULT 0,
    total_routes_completed INTEGER DEFAULT 0,
    total_challenges_completed INTEGER DEFAULT 0,
    
    -- Settings
    theme VARCHAR(50) DEFAULT 'strawhat',
    notifications_enabled BOOLEAN DEFAULT TRUE,
    location_sharing_enabled BOOLEAN DEFAULT TRUE,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    is_banned BOOLEAN DEFAULT FALSE,
    
    CONSTRAINT valid_pirate_rank CHECK (pirate_rank IN (
        'Cabin Boy', 'Deckhand', 'Sailor', 'Navigator', 
        'First Mate', 'Captain', 'Super Rookie', 
        'Warlord', 'Yonko Commander', 'Yonko', 'Pirate King'
    ))
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_pirate_rank ON users(pirate_rank);
CREATE INDEX idx_users_total_berries ON users(total_berries DESC);
CREATE INDEX idx_users_level ON users(level DESC);

-- ============================================================
-- REGIONS AND LOCATIONS
-- ============================================================

CREATE TABLE regions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    image_url TEXT,
    
    -- Geographic bounds
    center_latitude DECIMAL(10, 8) NOT NULL,
    center_longitude DECIMAL(11, 8) NOT NULL,
    radius_km DECIMAL(10, 2) DEFAULT 10.0,
    
    -- One Piece theming
    sea_name VARCHAR(100), -- e.g., "East Blue", "Grand Line"
    island_name VARCHAR(100),
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_regions_location ON regions(center_latitude, center_longitude);

-- ============================================================
-- BARS
-- ============================================================

CREATE TABLE bars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    region_id UUID REFERENCES regions(id),
    
    -- Basic info
    name VARCHAR(200) NOT NULL,
    description TEXT,
    address VARCHAR(500) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'USA',
    phone_number VARCHAR(20),
    website_url TEXT,
    
    -- Location
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    geofence_radius_meters INTEGER DEFAULT 50,
    
    -- One Piece theming
    op_name VARCHAR(200), -- Themed name, e.g., "Baratie"
    op_description TEXT,
    
    -- Business info
    average_price_range VARCHAR(10), -- $, $$, $$$, $$$$
    
    -- Media
    image_url TEXT,
    images JSONB DEFAULT '[]'::JSONB,
    
    -- Stats
    average_rating DECIMAL(3, 2) DEFAULT 0.00,
    total_reviews INTEGER DEFAULT 0,
    total_checkins INTEGER DEFAULT 0,
    berries_reward INTEGER DEFAULT 100,
    
    -- Hours (JSONB for flexibility)
    hours JSONB DEFAULT '{}'::JSONB,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    is_partner BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_bars_region ON bars(region_id);
CREATE INDEX idx_bars_location ON bars(latitude, longitude);
CREATE INDEX idx_bars_rating ON bars(average_rating DESC);
CREATE INDEX idx_bars_active ON bars(is_active) WHERE is_active = TRUE;

CREATE TABLE bar_drinks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bar_id UUID REFERENCES bars(id) ON DELETE CASCADE,
    
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    
    -- One Piece theming
    op_name VARCHAR(200),
    is_signature BOOLEAN DEFAULT FALSE,
    
    -- Media
    image_url TEXT,
    
    -- Status
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_bar_drinks_bar ON bar_drinks(bar_id);

-- ============================================================
-- ROUTES (Bar Crawls)
-- ============================================================

CREATE TABLE routes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    region_id UUID REFERENCES regions(id),
    creator_id UUID REFERENCES users(id),
    
    -- Basic info
    name VARCHAR(200) NOT NULL,
    description TEXT,
    
    -- One Piece theming
    op_name VARCHAR(200), -- e.g., "Grand Line Route"
    op_description TEXT,
    
    -- Route details
    difficulty VARCHAR(20) DEFAULT 'Normal',
    estimated_duration_minutes INTEGER,
    total_distance_km DECIMAL(10, 2),
    total_bars INTEGER DEFAULT 0,
    
    -- Rewards
    completion_berries INTEGER DEFAULT 500,
    
    -- Media
    image_url TEXT,
    
    -- Stats
    times_completed INTEGER DEFAULT 0,
    average_rating DECIMAL(3, 2) DEFAULT 0.00,
    
    -- Status
    is_official BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_difficulty CHECK (difficulty IN ('Easy', 'Normal', 'Hard', 'Legendary'))
);

CREATE INDEX idx_routes_region ON routes(region_id);
CREATE INDEX idx_routes_creator ON routes(creator_id);
CREATE INDEX idx_routes_difficulty ON routes(difficulty);

CREATE TABLE route_bars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id UUID REFERENCES routes(id) ON DELETE CASCADE,
    bar_id UUID REFERENCES bars(id) ON DELETE CASCADE,
    
    sequence_order INTEGER NOT NULL,
    is_required BOOLEAN DEFAULT TRUE,
    bonus_berries INTEGER DEFAULT 0,
    
    -- Optional time constraints
    recommended_arrival_time TIME,
    time_limit_minutes INTEGER,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(route_id, bar_id),
    UNIQUE(route_id, sequence_order)
);

CREATE INDEX idx_route_bars_route ON route_bars(route_id);
CREATE INDEX idx_route_bars_bar ON route_bars(bar_id);

-- ============================================================
-- CHECK-INS
-- ============================================================

CREATE TABLE checkins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    bar_id UUID REFERENCES bars(id) ON DELETE CASCADE,
    route_id UUID REFERENCES routes(id),
    
    -- Location verification
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_method VARCHAR(50),
    
    -- Rewards
    berries_earned INTEGER DEFAULT 0,
    bonus_berries INTEGER DEFAULT 0,
    
    -- Metadata
    notes TEXT,
    photo_url TEXT,
    
    -- Timestamps
    checked_in_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Prevent duplicate check-ins within time window
    CONSTRAINT unique_recent_checkin UNIQUE (user_id, bar_id, checked_in_at)
);

CREATE INDEX idx_checkins_user ON checkins(user_id);
CREATE INDEX idx_checkins_bar ON checkins(bar_id);
CREATE INDEX idx_checkins_route ON checkins(route_id);
CREATE INDEX idx_checkins_time ON checkins(checked_in_at DESC);

CREATE TABLE user_route_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    route_id UUID REFERENCES routes(id) ON DELETE CASCADE,
    
    -- Progress tracking
    status VARCHAR(20) DEFAULT 'not_started',
    bars_completed INTEGER DEFAULT 0,
    current_bar_order INTEGER DEFAULT 0,
    
    -- Timestamps
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    
    -- Stats
    total_time_minutes INTEGER,
    total_berries_earned INTEGER DEFAULT 0,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(user_id, route_id),
    CONSTRAINT valid_status CHECK (status IN ('not_started', 'in_progress', 'completed', 'abandoned'))
);

CREATE INDEX idx_user_route_progress_user ON user_route_progress(user_id);
CREATE INDEX idx_user_route_progress_route ON user_route_progress(route_id);
CREATE INDEX idx_user_route_progress_status ON user_route_progress(status);

-- ============================================================
-- CHALLENGES AND BADGES
-- ============================================================

CREATE TABLE challenges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Basic info
    name VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    
    -- One Piece theming
    op_name VARCHAR(200),
    op_description TEXT,
    
    -- Challenge details
    type VARCHAR(50) NOT NULL,
    difficulty VARCHAR(20) DEFAULT 'Normal',
    
    -- Requirements (flexible JSONB)
    requirements JSONB NOT NULL,
    
    -- Rewards
    berries_reward INTEGER DEFAULT 100,
    experience_reward INTEGER DEFAULT 50,
    badge_id UUID,
    
    -- Time constraints
    is_timed BOOLEAN DEFAULT FALSE,
    time_limit_minutes INTEGER,
    
    -- Availability
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    is_repeatable BOOLEAN DEFAULT FALSE,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_challenge_type CHECK (type IN (
        'checkin_count', 'route_completion', 'social', 
        'photo', 'trivia', 'scavenger_hunt', 'special'
    )),
    CONSTRAINT valid_challenge_difficulty CHECK (difficulty IN ('Easy', 'Normal', 'Hard', 'Legendary'))
);

CREATE INDEX idx_challenges_type ON challenges(type);
CREATE INDEX idx_challenges_active ON challenges(is_active) WHERE is_active = TRUE;

CREATE TABLE challenge_completions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    challenge_id UUID REFERENCES challenges(id) ON DELETE CASCADE,
    
    -- Progress
    progress JSONB DEFAULT '{}'::JSONB,
    is_completed BOOLEAN DEFAULT FALSE,
    
    -- Rewards claimed
    berries_claimed INTEGER DEFAULT 0,
    experience_claimed INTEGER DEFAULT 0,
    
    -- Timestamps
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    
    -- Proof (for photo challenges, etc.)
    proof_url TEXT,
    proof_verified BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_challenge_completions_user ON challenge_completions(user_id);
CREATE INDEX idx_challenge_completions_challenge ON challenge_completions(challenge_id);
CREATE INDEX idx_challenge_completions_completed ON challenge_completions(is_completed);

CREATE TABLE badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Basic info
    name VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    
    -- One Piece theming
    op_name VARCHAR(100),
    
    -- Visual
    icon_url TEXT NOT NULL,
    color VARCHAR(20),
    
    -- Rarity
    rarity VARCHAR(20) DEFAULT 'Common',
    
    -- Stats
    total_earned INTEGER DEFAULT 0,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_rarity CHECK (rarity IN ('Common', 'Rare', 'Epic', 'Legendary'))
);

CREATE TABLE user_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    badge_id UUID REFERENCES badges(id) ON DELETE CASCADE,
    
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Optional: how it was earned
    source_type VARCHAR(50),
    source_id UUID,
    
    UNIQUE(user_id, badge_id)
);

CREATE INDEX idx_user_badges_user ON user_badges(user_id);
CREATE INDEX idx_user_badges_badge ON user_badges(badge_id);

-- ============================================================
-- CREWS (Social Groups)
-- ============================================================

CREATE TABLE crews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Basic info
    name VARCHAR(100) NOT NULL,
    description TEXT,
    
    -- One Piece theming
    op_name VARCHAR(100), -- e.g., "Straw Hat Pirates"
    jolly_roger_url TEXT,
    
    -- Captain (creator/leader)
    captain_id UUID REFERENCES users(id),
    
    -- Stats
    total_members INTEGER DEFAULT 1,
    total_berries INTEGER DEFAULT 0,
    total_routes_completed INTEGER DEFAULT 0,
    
    -- Settings
    is_public BOOLEAN DEFAULT TRUE,
    max_members INTEGER DEFAULT 20,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_crews_captain ON crews(captain_id);
CREATE INDEX idx_crews_public ON crews(is_public) WHERE is_public = TRUE;

CREATE TABLE crew_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    crew_id UUID REFERENCES crews(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    
    -- Role
    role VARCHAR(50) DEFAULT 'Member',
    
    -- Stats within crew
    berries_contributed INTEGER DEFAULT 0,
    
    -- Timestamps
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(crew_id, user_id),
    CONSTRAINT valid_role CHECK (role IN ('Captain', 'First Mate', 'Officer', 'Member'))
);

CREATE INDEX idx_crew_members_crew ON crew_members(crew_id);
CREATE INDEX idx_crew_members_user ON crew_members(user_id);

CREATE TABLE crew_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    crew_id UUID REFERENCES crews(id) ON DELETE CASCADE,
    route_id UUID REFERENCES routes(id),
    
    -- Session info
    name VARCHAR(200),
    scheduled_date DATE,
    scheduled_time TIME,
    
    -- Status
    status VARCHAR(20) DEFAULT 'planned',
    
    -- Participants
    participants JSONB DEFAULT '[]'::JSONB,
    
    -- Stats
    total_checkins INTEGER DEFAULT 0,
    total_berries_earned INTEGER DEFAULT 0,
    
    -- Timestamps
    started_at TIMESTAMP WITH TIME ZONE,
    ended_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_session_status CHECK (status IN ('planned', 'active', 'completed', 'cancelled'))
);

CREATE INDEX idx_crew_sessions_crew ON crew_sessions(crew_id);
CREATE INDEX idx_crew_sessions_date ON crew_sessions(scheduled_date);

-- ============================================================
-- SOCIAL FEATURES
-- ============================================================

CREATE TABLE friendships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requester_id UUID REFERENCES users(id) ON DELETE CASCADE,
    addressee_id UUID REFERENCES users(id) ON DELETE CASCADE,
    
    status VARCHAR(20) DEFAULT 'pending',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(requester_id, addressee_id),
    CONSTRAINT different_users CHECK (requester_id != addressee_id),
    CONSTRAINT valid_friendship_status CHECK (status IN ('pending', 'accepted', 'declined', 'blocked'))
);

CREATE INDEX idx_friendships_requester ON friendships(requester_id);
CREATE INDEX idx_friendships_addressee ON friendships(addressee_id);
CREATE INDEX idx_friendships_status ON friendships(status);

CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    bar_id UUID REFERENCES bars(id) ON DELETE CASCADE,
    
    -- Review content
    rating INTEGER NOT NULL,
    title VARCHAR(200),
    content TEXT,
    
    -- Media
    photos JSONB DEFAULT '[]'::JSONB,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(user_id, bar_id),
    CONSTRAINT valid_rating CHECK (rating >= 1 AND rating <= 5)
);

CREATE INDEX idx_reviews_user ON reviews(user_id);
CREATE INDEX idx_reviews_bar ON reviews(bar_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);

-- ============================================================
-- LEADERBOARDS
-- ============================================================

CREATE TABLE leaderboards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Leaderboard type
    type VARCHAR(50) NOT NULL,
    period VARCHAR(20) NOT NULL,
    region_id UUID REFERENCES regions(id),
    
    -- Time period
    period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    
    -- Rankings (stored as JSONB for flexibility)
    rankings JSONB NOT NULL DEFAULT '[]'::JSONB,
    
    -- Timestamps
    calculated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_leaderboard_type CHECK (type IN ('berries', 'checkins', 'routes', 'challenges', 'crew')),
    CONSTRAINT valid_period CHECK (period IN ('weekly', 'monthly', 'all_time'))
);

CREATE INDEX idx_leaderboards_type_period ON leaderboards(type, period);
CREATE INDEX idx_leaderboards_region ON leaderboards(region_id);
CREATE INDEX idx_leaderboards_dates ON leaderboards(period_start, period_end);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    
    -- Content
    type VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    body TEXT NOT NULL,
    data JSONB DEFAULT '{}'::JSONB,
    
    -- Status
    is_read BOOLEAN DEFAULT FALSE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    read_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT valid_notification_type CHECK (type IN (
        'checkin', 'badge', 'rank_up', 'friend_request', 
        'crew_invite', 'challenge', 'system', 'promotion'
    ))
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = FALSE;
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);

CREATE TABLE activity_feed (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    
    -- Activity details
    activity_type VARCHAR(50) NOT NULL,
    content JSONB NOT NULL,
    
    -- Visibility
    visibility VARCHAR(20) DEFAULT 'friends',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT valid_activity_type CHECK (activity_type IN (
        'checkin', 'badge_earned', 'rank_up', 'route_completed',
        'challenge_completed', 'joined_crew', 'friend_added'
    )),
    CONSTRAINT valid_visibility CHECK (visibility IN ('public', 'friends', 'crew', 'private'))
);

CREATE INDEX idx_activity_feed_user ON activity_feed(user_id);
CREATE INDEX idx_activity_feed_type ON activity_feed(activity_type);
CREATE INDEX idx_activity_feed_created ON activity_feed(created_at DESC);

-- ============================================================
-- SAFETY FEATURES
-- ============================================================

CREATE TABLE emergency_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    
    name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    relationship VARCHAR(50),
    
    is_primary BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_emergency_contacts_user ON emergency_contacts(user_id);

CREATE TABLE safe_ride_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    
    -- Location
    pickup_latitude DECIMAL(10, 8) NOT NULL,
    pickup_longitude DECIMAL(11, 8) NOT NULL,
    pickup_address TEXT,
    
    destination_latitude DECIMAL(10, 8),
    destination_longitude DECIMAL(11, 8),
    destination_address TEXT,
    
    -- Ride service
    service_type VARCHAR(50) NOT NULL,
    
    -- Status
    status VARCHAR(20) DEFAULT 'requested',
    
    -- Timestamps
    requested_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT valid_service_type CHECK (service_type IN ('uber', 'lyft', 'taxi', 'designated_driver')),
    CONSTRAINT valid_ride_status CHECK (status IN ('requested', 'confirmed', 'in_progress', 'completed', 'cancelled'))
);

CREATE INDEX idx_safe_ride_requests_user ON safe_ride_requests(user_id);
CREATE INDEX idx_safe_ride_requests_status ON safe_ride_requests(status);

-- ============================================================
-- REPORTS AND MODERATION
-- ============================================================

CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID REFERENCES users(id),
    
    -- What's being reported
    target_type VARCHAR(50) NOT NULL,
    target_id UUID NOT NULL,
    
    -- Report details
    reason VARCHAR(100) NOT NULL,
    description TEXT,
    
    -- Status
    status VARCHAR(20) DEFAULT 'pending',
    
    -- Resolution
    resolved_by UUID REFERENCES users(id),
    resolution_notes TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT valid_target_type CHECK (target_type IN ('user', 'review', 'bar', 'crew')),
    CONSTRAINT valid_report_status CHECK (status IN ('pending', 'investigating', 'resolved', 'dismissed'))
);

CREATE INDEX idx_reports_reporter ON reports(reporter_id);
CREATE INDEX idx_reports_target ON reports(target_type, target_id);
CREATE INDEX idx_reports_status ON reports(status);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Update user stats on check-in
CREATE OR REPLACE FUNCTION update_user_checkin_stats()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE users 
    SET 
        total_checkins = total_checkins + 1,
        total_berries = total_berries + NEW.berries_earned + NEW.bonus_berries,
        updated_at = NOW()
    WHERE id = NEW.user_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_user_checkin_stats
    AFTER INSERT ON checkins
    FOR EACH ROW
    EXECUTE FUNCTION update_user_checkin_stats();

-- Update bar stats on check-in
CREATE OR REPLACE FUNCTION update_bar_checkin_stats()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE bars 
    SET 
        total_checkins = total_checkins + 1,
        updated_at = NOW()
    WHERE id = NEW.bar_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_bar_checkin_stats
    AFTER INSERT ON checkins
    FOR EACH ROW
    EXECUTE FUNCTION update_bar_checkin_stats();

-- Update bar average rating on review
CREATE OR REPLACE FUNCTION update_bar_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE bars 
    SET 
        average_rating = (
            SELECT AVG(rating)::DECIMAL(3,2) 
            FROM reviews 
            WHERE bar_id = NEW.bar_id
        ),
        total_reviews = (
            SELECT COUNT(*) 
            FROM reviews 
            WHERE bar_id = NEW.bar_id
        ),
        updated_at = NOW()
    WHERE id = NEW.bar_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_bar_rating
    AFTER INSERT OR UPDATE ON reviews
    FOR EACH ROW
    EXECUTE FUNCTION update_bar_rating();

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_bars_updated_at
    BEFORE UPDATE ON bars
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_routes_updated_at
    BEFORE UPDATE ON routes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_crews_updated_at
    BEFORE UPDATE ON crews
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
