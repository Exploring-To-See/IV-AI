import { Stack } from 'expo-router';

/** A plain Stack for now. Tab bars and side rails arrive with the component kit. */
export default function OrganiserLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
