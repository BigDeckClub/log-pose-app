import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';

import { Button } from '@/components/common/Button';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';

export default function AgeVerificationScreen() {
  const [dateOfBirth, setDateOfBirth] = useState(new Date(2000, 0, 1));
  const [showPicker, setShowPicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { verifyAge } = useAuthStore();

  const calculateAge = (birthDate: Date): number => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleVerify = async () => {
    const age = calculateAge(dateOfBirth);
    
    if (age < 21) {
      Alert.alert(
        'Age Requirement',
        'You must be 21 or older to use this app. Come back when you\'re old enough to join the crew!',
        [{ text: 'OK' }]
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await verifyAge(dateOfBirth);
      router.replace('/(tabs)/navigate');
    } catch (error) {
      Alert.alert('Error', 'Could not verify age. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>🍺</Text>
        </View>

        <Text style={styles.title}>Age Verification</Text>
        <Text style={styles.subtitle}>
          To embark on this adventure, you must be at least 21 years old.
          Please verify your date of birth.
        </Text>

        <View style={styles.dateContainer}>
          <Text style={styles.label}>Date of Birth</Text>
          <Button
            title={formatDate(dateOfBirth)}
            onPress={() => setShowPicker(true)}
            variant="secondary"
          />
          
          {showPicker && (
            <DateTimePicker
              value={dateOfBirth}
              mode="date"
              display="spinner"
              onChange={(event, selectedDate) => {
                setShowPicker(false);
                if (selectedDate) {
                  setDateOfBirth(selectedDate);
                }
              }}
              maximumDate={new Date()}
              minimumDate={new Date(1900, 0, 1)}
            />
          )}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            🏴‍☠️ This information is required by law and will be kept secure.
            We take responsible drinking seriously.
          </Text>
        </View>

        <Button
          title={isSubmitting ? 'Verifying...' : 'Confirm Age'}
          onPress={handleVerify}
          variant="primary"
          disabled={isSubmitting}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          By confirming, you certify that you are 21 years of age or older
          and agree to drink responsibly.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  dateContainer: {
    gap: 12,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    paddingTop: 16,
  },
  footerText: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});
