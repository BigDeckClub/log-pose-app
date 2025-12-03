import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#FFF8E7',
        },
        headerTintColor: '#D32F2F',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="login"
        options={{
          title: 'Set Sail',
          headerBackTitle: 'Back',
        }}
      />
      <Stack.Screen
        name="register"
        options={{
          title: 'Join the Crew',
          headerBackTitle: 'Back',
        }}
      />
      <Stack.Screen
        name="age-verification"
        options={{
          title: 'Age Verification',
          headerBackVisible: false,
        }}
      />
    </Stack>
  );
}
