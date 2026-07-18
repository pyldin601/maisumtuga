import AuthButton from './components/auth/AuthButton.tsx';
import AppDock from './components/dock/AppDock.tsx';
import SettingsButton from './components/dock/SettingsButton.tsx';
import FryPeek from './components/FryPeek.tsx';
import VerbQuizSession from './components/quiz/VerbQuizSession/VerbQuizSession.tsx';
import { useFryPeek } from './hooks/useFryPeek.ts';
import { useQuizSettings } from './hooks/useQuizSettings.ts';
import { useScheduleBootstrap } from './hooks/useScheduleBootstrap.ts';

export default function App() {
  const { quizVerbTimes, quizVerbType, setQuizVerbTimes, setQuizVerbType } = useQuizSettings();
  const { isFryVisible, registerHintPeek } = useFryPeek();
  const scheduleBootstrap = useScheduleBootstrap();

  if (scheduleBootstrap.status !== 'ready') {
    return <main className="page" />;
  }

  return (
    <main className="page">
      {isFryVisible && <FryPeek />}
      <AppDock>
        <SettingsButton
          onQuizVerbTimesChange={setQuizVerbTimes}
          onQuizVerbTypeChange={setQuizVerbType}
          quizVerbTimes={quizVerbTimes}
          quizVerbType={quizVerbType}
        />
        <AuthButton />
      </AppDock>
      <VerbQuizSession
        leitnerState={scheduleBootstrap.leitnerState}
        onHintPeek={registerHintPeek}
        quizVerbTimes={quizVerbTimes}
        quizVerbType={quizVerbType}
      />
    </main>
  );
}
