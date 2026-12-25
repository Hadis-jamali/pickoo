import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ChoicesScreen } from './src/screens/ChoicesScreen';
import { GutCheckScreen } from './src/screens/GutCheckScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { RevealScreen } from './src/screens/RevealScreen';
import { useDecisionFlow } from './src/useDecisionFlow';

function CurrentScreen() {
  const { state, start, goHome, editOptions, decide, showGutCheck, showAlternatives } = useDecisionFlow();

  switch (state.step) {
    case 'home':
      return <HomeScreen onStart={start} />;
    case 'choices':
      return (
        <ChoicesScreen options={state.options} onChange={editOptions} onBack={goHome} onDecide={decide} />
      );
    case 'reveal':
      return (
        <RevealScreen
          options={state.options}
          picked={state.picked}
          onDone={goHome}
          onUnsure={showGutCheck}
        />
      );
    case 'gutCheck':
      return <GutCheckScreen onGood={goHome} onDisappointed={showAlternatives} />;
    case 'finalReveal':
      return (
        <RevealScreen
          options={state.options}
          picked={state.picked}
          onDone={goHome}
          showKnewIt={state.options.length === 2}
        />
      );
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
