import { Redirect } from 'expo-router';
import { View, Text, StyleSheet, Image } from 'react-native';

import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/common/Button';
import { colors } from '@/theme/colors';

export default function Index() {
  const { user, isAuthenticated } = useAuthStore();

  // If user is authenticated and age-verified, redirect to main app
  if (isAuthenticated && user?.isAgeVerified) {
    return <Redirect href="/(tabs)/navigate" />;
  }

  // If authenticated but not age-verified, redirect to age verification
  if (isAuthenticated && !user?.isAgeVerified) {
    return <Redirect href="/(auth)/age-verification" />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Log Pose</Text>
        <Text style={styles.subtitle}>Navigate Your Bar Crawl Adventure</Text>
      </View>

      <View style={styles.logoContainer}>
        {/* Placeholder for Log Pose compass logo */}
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>🧭</Text>
        </View>
      </View>

      <View style={styles.tagline}>
        <Text style={styles.taglineText}>
          Set sail on the Grand Line of nightlife!
        </Text>
        <Text style={styles.taglineSubtext}>
          Discover bars, earn berries, and become the Pirate King of bar crawls.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Set Sail"
          onPress={() => {}}
          href="/(auth)/login"
          variant="primary"
        />
        <Button
          title="Join the Crew"
          onPress={() => {}}
          href="/(auth)/register"
          variant="secondary"
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Must be 21+ to use this app
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.primary,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 18,
    color: colors.textSecondary,
    marginTop: 8,
  },
  logoContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  logoPlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  logoText: {
    fontSize: 100,
  },
  tagline: {
    alignItems: 'center',
    marginBottom: 40,
  },
  taglineText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  taglineSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonContainer: {
    gap: 16,
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
