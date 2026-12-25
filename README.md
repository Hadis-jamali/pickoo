# Pickoo

A small offline app for tiny decisions. Add 2 to 6 options, let Pickoo pick one, then check how you feel about it.

Built with Expo, React Native and TypeScript.

## Run it

```sh
npm install
npm start
```

Press `i` for the iOS simulator or `a` for the Android emulator.

## Check it

```sh
npm run check
```

Runs the tests, the linter and the type checker. Tests live in a `__tests__` folder beside the code they cover, in `*.spec.ts` and `*.spec.tsx` files.

## Find your way around

- `App.tsx` shows the screen for the current step.
- `src/flow.ts` holds the steps and the rules for moving between them, as a pure reducer.
- `src/decide.ts` and `src/rules.ts` hold the option logic and limits.
- `src/screens/` has one file per screen, built from the shared parts in `src/components/`.
- `src/theme.ts` holds every colour and text style.
