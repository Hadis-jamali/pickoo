import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { otherOptions } from './src/decide';
import { ChoicesScreen } from './src/screens/ChoicesScreen';
import { GutCheckScreen } from './src/screens/GutCheckScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { RevealScreen } from './src/screens/RevealScreen';
import { WishScreen } from './src/screens/WishScreen';
import { useDecisionFlow } from './src/useDecisionFlow';

function CurrentScreen() {
  const { state, start, goHome, editOptions, decide, showGutCheck, disappointed, choose } =
    useDecisionFlow();

  switch (state.step) {
    case 'home':
      return <HomeScreen decided={state.decided} onStart={start} />;
    case 'choices':
      return (
        <ChoicesScreen options={state.options} onChange={editOptions} onBack={goHome} onDecide={decide} />
      );
    case 'reveal':
      return <RevealScreen result={state} onDone={goHome} onUnsure={showGutCheck} />;
    case 'gutCheck':
      return <GutCheckScreen onGood={goHome} onDisappointed={disappointed} />;
    case 'wish':
      return (
        <WishScreen options={otherOptions(state.options, state.picked)} onChoose={choose} />
      );
    case 'finalReveal':
      return <RevealScreen result={state} onDone={goHome} />;
  }
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <CurrentScreen />
    </SafeAreaProvider>
  );
}
