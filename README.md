<img width="3444" height="1434" alt="pickoo-readme" src="https://github.com/user-attachments/assets/1aea5da6-2106-4e0c-9d76-bb7777182e29" />



# Pickoo

**An iPhone app that makes small decisions for you, and helps you find out what you really want.**

Add 2 to 6 options and Pickoo picks one. Then it asks: **are you secretly disappointed?**

That gut check is what makes it special. A random pick is easy, but how you feel about it shows what you really wanted. *You knew it! 😄*

Your last 3 decisions are saved on your phone, so you can pick again with one tap.

Offline and private: no account, no ads, no tracking, very simple to use!

## About this project

I built Pickoo to take one small idea all the way from a first step to the App Store.

I care about how an app feels, not only how it works. I compared different designs before building them, kept one clear action on each screen. I also checked the layout on small and large iPhones and with larger text.

### Built with

- **React Native, Expo and TypeScript** for the app
- **react-native-svg** for the wheel and icons, all drawn in code
- **react-native-view-shot** and **expo-sharing** to turn an answer into a picture you can send to a friend
- **react-native-safe-area-context** to fit every iPhone screen
- **Jest** and **React Native Testing Library** for tests, with **ESLint** for clean code

### Choices I made

- **Simple logic:** one typed reducer controls every step, so extra taps can't break the flow.
- **Few packages:** navigation, animation and storage use what React and React Native already offer.
- **Accessible:** supports VoiceOver, larger text and Reduce Motion.
- **Private:** no account, ads or tracking. Decisions stay on the phone.

### App Store

I made a [help page](https://hadis-jamali.github.io/pickoo-help/) and a [privacy policy](https://hadis-jamali.github.io/pickoo-help/privacy.html), hosted with GitHub Pages, and a separate support email. I tested the app on a real iPhone with TestFlight before sending it to Apple for review.

## Run it

```sh
npm install
npm start
```

`npm run check` runs the tests, linter and type checker.
