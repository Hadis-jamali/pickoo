# Pickle Me

A small offline React Native app (Expo, TypeScript) that picks between two options.

## Keep it light

- Add a dependency, asset or feature only when the app needs it. Prefer React Native built-ins.
- Check performance with every change: startup, smooth interactions and bundle size.

## Rules

- Check the docs for the Expo version in `package.json` before using an API: https://docs.expo.dev/llms.txt
- Install packages with `npx expo install <package>` to get compatible versions.
- Do not create or edit `ios/` or `android/` by hand; configure native settings in `app.json`.
- Before finishing a change, run `npx tsc --noEmit` and `npx expo-doctor`.
