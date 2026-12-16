# Expo and React Native

Add a native app when distribution, hardware or lifecycle requirements justify it.
Share API contracts, design tokens and pure TypeScript logic. Use native navigation
and controls. Check [Expo native UI guidance](https://github.com/expo/skills/tree/main/plugins/expo/skills/expo-native-ui)
for the installed SDK.

## Device checks

- Test permission refusal, headset changes, interruptions and returning from
  background on physical devices. Stop microphone capture when the session ends.
- For browser speech engines, prove PCM capture and runtime compatibility in an
  [Expo development build](https://docs.expo.dev/develop/development-builds/introduction/).
  Offer a verified web path until native parity is established. Require consent
  and a retention policy before transferring audio to a server.
- Use secure platform storage for credentials. Test token expiry, offline
  conflicts, deep links and relaunch. Check runtime compatibility and rollback
  before distributing an over-the-air update.

Profile cold start, JS and UI frame drops, memory and battery in a release build.
Measure long sessions, renders, virtualized lists and audio transfers across
native boundaries. Follow the [React Native performance guide](https://reactnative.dev/docs/performance).
