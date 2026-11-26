import { Stack } from 'expo-router';

/** A plain Stack for now. Tab bars and side rails arrive with the component kit. */
export default function OwnerLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
