import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';

import VerbQuiz from '../VerbQuiz/VerbQuiz.tsx';
import type { QuizVerbType, VerbTimeShortName } from '../../../data/verbTypes.ts';
import type { LeitnerState } from '../../../services/leitner.ts';
import { createSessionQuestions } from './createSessionQuestions.ts';
import { useVerbQuizSession } from './useVerbQuizSession.ts';

const nextQuizDelay = 250;

type RowStyle = CSSProperties & {
  '--row-offset': number;
};

function getRowStyle(rowOffset: number): RowStyle {
  return { '--row-offset': rowOffset };
}

interface VerbQuizSessionProps {
  leitnerState: LeitnerState;
  onHintPeek?: () => void;
  quizVerbTimes: readonly VerbTimeShortName[];
  quizVerbType: QuizVerbType;
}

export default function VerbQuizSession({
  leitnerState,
  onHintPeek,
  quizVerbTimes,
  quizVerbType,
}: VerbQuizSessionProps) {
  const [initialQuestions] = useState(() => createSessionQuestions(leitnerState, quizVerbType, quizVerbTimes));
  const { continueSession, isClosed, items, resolveCorrectQuestion, resolveWrongQuestion, showNextQuestion } =
    useVerbQuizSession(initialQuestions);
  const nextQuizTimeoutRef = useRef<number | null>(null);
  const sessionInputsRef = useRef({ leitnerState, quizVerbTimes, quizVerbType });

  const clearPendingNextQuestion = useCallback((): void => {
    if (nextQuizTimeoutRef.current) {
      window.clearTimeout(nextQuizTimeoutRef.current);
      nextQuizTimeoutRef.current = null;
    }
  }, []);

  // Start a fresh session whenever the Leitner state or quiz settings change.
  useEffect(() => {
    const previousInputs = sessionInputsRef.current;
    const hasSameInputs =
      previousInputs.leitnerState === leitnerState &&
      previousInputs.quizVerbType === quizVerbType &&
      previousInputs.quizVerbTimes === quizVerbTimes;

    if (hasSameInputs) {
      return;
    }

    sessionInputsRef.current = { leitnerState, quizVerbTimes, quizVerbType };
    clearPendingNextQuestion();
    continueSession(createSessionQuestions(leitnerState, quizVerbType, quizVerbTimes));
  }, [clearPendingNextQuestion, continueSession, leitnerState, quizVerbTimes, quizVerbType]);

  // Prevent pending UI timers from appending questions after unmount.
  useEffect(() => clearPendingNextQuestion, [clearPendingNextQuestion]);

  function scheduleNextQuestion(): void {
    nextQuizTimeoutRef.current = window.setTimeout(() => {
      showNextQuestion();
    }, nextQuizDelay);
  }

  function resolveAnswer(answerId: string, typedAnswer: string, status: 'correct' | 'wrong'): void {
    const item = items.find((currentItem) => currentItem.answer.answerId === answerId);

    if (item) {
      if (status === 'correct') {
        leitnerState.moveItemToNextBox(item.question);
      } else {
        leitnerState.moveItemToFirstBox(item.question);
      }
    }

    if (status === 'correct') {
      resolveCorrectQuestion(answerId, typedAnswer);
    } else {
      resolveWrongQuestion(answerId, typedAnswer);
    }

    scheduleNextQuestion();
  }

  function handleContinue(): void {
    continueSession(createSessionQuestions(leitnerState, quizVerbType, quizVerbTimes));
  }

  const rowCount = items.length + (isClosed ? 1 : 0);

  return (
    <form className="quiz-flow" aria-label="Portuguese verb quiz" onSubmit={(event) => event.preventDefault()}>
      {items.map((item, index) => {
        const isActive = item.answer.answerStatus === 'pending';
        const isHistory = !isActive && (isClosed || index < items.length - 1);

        return (
          <section
            className={isHistory ? 'quiz quiz--history' : 'quiz quiz--active'}
            key={item.answer.answerId}
            style={getRowStyle(index - rowCount + 1)}
          >
            <VerbQuiz
              autoFocus={isActive}
              isActive={isActive}
              onCorrect={(typedAnswer) => resolveAnswer(item.answer.answerId, typedAnswer, 'correct')}
              onHintPeek={onHintPeek}
              onWrong={(typedAnswer) => resolveAnswer(item.answer.answerId, typedAnswer, 'wrong')}
              question={item.question}
              showHints={!isHistory}
            />
          </section>
        );
      })}

      {isClosed && (
        <section className="quiz quiz--active session-closed" style={getRowStyle(0)}>
          <p>por agora, está feito</p>
          <button type="button" onClick={handleContinue}>
            continuar
          </button>
        </section>
      )}
    </form>
  );
}
