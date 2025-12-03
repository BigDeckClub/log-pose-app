import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

import { colors } from '@/theme/colors';
import type { PirateRank } from '@/types/user';

interface BountyPosterProps {
  displayName: string;
  username: string;
  pirateRank: PirateRank;
  totalBerries: number;
  avatarUrl?: string;
}

/**
 * BountyPoster - Wanted poster style profile display
 * 
 * Displays user profile in the iconic One Piece wanted poster style.
 */
export function BountyPoster({
  displayName,
  username,
  pirateRank,
  totalBerries,
  avatarUrl,
}: BountyPosterProps) {
  const formatBounty = (berries: number): string => {
    if (berries >= 1000000) {
      return `${(berries / 1000000).toFixed(1)}M`;
    }
    if (berries >= 1000) {
      return `${(berries / 1000).toFixed(1)}K`;
    }
    return berries.toLocaleString();
  };

  return (
    <View style={styles.container}>
      {/* Poster Header */}
      <View style={styles.header}>
        <Text style={styles.wantedText}>WANTED</Text>
      </View>

      {/* Photo Frame */}
      <View style={styles.photoFrame}>
        {avatarUrl ? (
          <Image source={{ uri: avatarUrl }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text style={styles.photoPlaceholderText}>
              {displayName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      {/* Name */}
      <View style={styles.nameContainer}>
        <Text style={styles.displayName} numberOfLines={1}>
          {displayName}
        </Text>
        <Text style={styles.username}>@{username}</Text>
      </View>

      {/* Bounty */}
      <View style={styles.bountyContainer}>
        <Text style={styles.bountyLabel}>BOUNTY</Text>
        <Text style={styles.bountyAmount}>
          {formatBounty(totalBerries)}
          <Text style={styles.berryCurrency}> 🪙</Text>
        </Text>
      </View>

      {/* Rank */}
      <View style={styles.rankContainer}>
        <Text style={styles.rankLabel}>RANK</Text>
        <Text style={styles.rankValue}>{pirateRank}</Text>
      </View>

      {/* Poster Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>DEAD OR ALIVE</Text>
      </View>

      {/* Poster Corners */}
      <View style={[styles.corner, styles.cornerTopLeft]} />
      <View style={[styles.corner, styles.cornerTopRight]} />
      <View style={[styles.corner, styles.cornerBottomLeft]} />
      <View style={[styles.corner, styles.cornerBottomRight]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5DEB3', // Parchment
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 4,
    borderColor: '#8B4513',
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  wantedText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8B0000',
    letterSpacing: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  photoFrame: {
    alignSelf: 'center',
    width: 140,
    height: 140,
    borderRadius: 4,
    borderWidth: 3,
    borderColor: '#5C4033',
    backgroundColor: colors.surface,
    marginBottom: 12,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  photoPlaceholderText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: colors.surface,
  },
  nameContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  displayName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C1810',
    textAlign: 'center',
  },
  username: {
    fontSize: 14,
    color: '#5C4033',
    marginTop: 2,
  },
  bountyContainer: {
    alignItems: 'center',
    marginVertical: 8,
    paddingVertical: 8,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: 'rgba(92, 64, 51, 0.3)',
  },
  bountyLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5C4033',
    letterSpacing: 2,
  },
  bountyAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#8B0000',
  },
  berryCurrency: {
    fontSize: 28,
  },
  rankContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  rankLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#5C4033',
    letterSpacing: 2,
  },
  rankValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C1810',
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    marginTop: 12,
  },
  footerText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#8B0000',
    letterSpacing: 4,
  },
  corner: {
    position: 'absolute',
    width: 20,
    height: 20,
    backgroundColor: '#5C4033',
  },
  cornerTopLeft: {
    top: -2,
    left: -2,
    borderBottomRightRadius: 20,
  },
  cornerTopRight: {
    top: -2,
    right: -2,
    borderBottomLeftRadius: 20,
  },
  cornerBottomLeft: {
    bottom: -2,
    left: -2,
    borderTopRightRadius: 20,
  },
  cornerBottomRight: {
    bottom: -2,
    right: -2,
    borderTopLeftRadius: 20,
  },
});
