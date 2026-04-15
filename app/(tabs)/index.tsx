import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-2xl font-bold text-blue-600">
        Welcome to NativeWind
      </Text>
      <Text className="mt-2 text-center text-base text-slate-600">
        Tailwind classes are now active in your Expo app.
      </Text>

      <Link href="/onboarding" asChild>
        <Pressable className="mt-6 rounded-full bg-blue-600 px-6 py-3 active:bg-blue-700">
          <Text className="text-base font-semibold text-white">
            Go to Onboarding
          </Text>
        </Pressable>
      </Link>
      <Link href="/(auth)/sign-in" asChild>
        <Pressable className="mt-6 rounded-full bg-blue-600 px-6 py-3 active:bg-blue-700">
          <Text className="text-base font-semibold text-white">Sign In</Text>
        </Pressable>
      </Link>
      <Link href="/(auth)/sign-up" asChild>
        <Pressable className="mt-6 rounded-full bg-blue-600 px-6 py-3 active:bg-blue-700">
          <Text className="text-base font-semibold text-white">Sign Up</Text>
        </Pressable>
      </Link>

      <Link href="/subscriptions/spotify" asChild>
        <Pressable className="mt-6 rounded-full bg-blue-600 px-6 py-3 active:bg-blue-700">
          <Text className="text-base font-semibold text-white">
            Subscriptions
          </Text>
        </Pressable>
      </Link>

      <Link
        href={{
          pathname: '/(tabs)/subscriptions/[id]',
          params: { id: 'claude-max' },
        }}
      >
        Claude Max Subscriptions
      </Link>
    </View>
  );
}
