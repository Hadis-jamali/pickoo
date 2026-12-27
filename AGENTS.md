# Pickoo

A small offline iPhone app (React Native, Expo, TypeScript) that picks one of 2 to 6 options, then asks how you feel about the pick.

## Keep it light

- Add a dependency, asset or feature only when the app needs it. Prefer React Native built-ins.
- iPhone only. Do not add iPad, Android or web support.
- No accounts, tracking or network requests. Decisions stay on the phone.

## Where things go

- `src/flow.ts`: the steps of a decision, as a pure reducer. Randomness stays in `src/useDecisionFlow.ts`.
- `src/screens/`: one file per screen. `src/components/`: shared parts.
- `src/theme.ts`: colors and text styles. Reuse them instead of writing new values.
- Tests are `*.spec.ts(x)` files in a `__tests__` folder next to the code.

## Easy to break

- The option inputs are uncontrolled on purpose, so typing stays reliable. Do not pass them `value`.
- The answer must always be fully visible. Check long options on an iPhone SE, and very large text.
- Animations use the native driver and respect Reduce Motion.

## Rules

- Check the docs for the Expo version in `package.json` before using an API: https://docs.expo.dev/llms.txt
- Install packages with `npx expo install <package>` to get compatible versions.
- Do not create or edit `ios/` by hand; configure native settings in `app.json`.
- Before finishing a change, run `npm run check` (tests, lint and types) and `npx expo-doctor`.
