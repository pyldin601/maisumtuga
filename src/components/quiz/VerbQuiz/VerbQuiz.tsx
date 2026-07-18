import { type ChangeEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';

import type { VerbQuizQuestion } from '../../../data/verbTypes.ts';
import { normalizeAnswer } from '../../../lib/normalizeAnswer.ts';
import QuizPrompt from './QuizPrompt.tsx';

type QuizStatus = 'active' | 'correct' | 'wrong';

interface VerbQuizProps {
  autoFocus?: boolean;
  isActive?: boolean;
  onCorrect?: (typedAnswer: string) => void;
  onHintPeek?: () => void;
  onWrong?: (typedAnswer: string) => void;
  question: VerbQuizQuestion;
  showHints?: boolean;
}

export default function VerbQuiz({
  autoFocus = false,
  isActive = true,
  onCorrect,
  onHintPeek,
  onWrong,
  question,
  showHints = true,
}: VerbQuizProps) {
  const { correctAnswer } = question;
  const [typedAnswer, setTypedAnswer] = useState('');
  const [status, setStatus] = useState<QuizStatus>('active');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isCorrect = status === 'correct';
  const isWrong = status === 'wrong';
  const isResolved = isCorrect || isWrong;

  useEffect(() => {
    if (autoFocus && isActive) {
      inputRef.current?.focus();
    }
  }, [autoFocus, isActive]);

  function resolveCorrect(): void {
    setTypedAnswer(correctAnswer);
    setStatus('correct');
    onCorrect?.(correctAnswer);
  }

  function resolveWrong(): void {
    setStatus('wrong');
    onWrong?.(typedAnswer);
  }

  function handleAnswerChange(event: ChangeEvent<HTMLInputElement>): void {
    const value = event.target.value;

    setTypedAnswer(value);

    if (normalizeAnswer(value) === normalizeAnswer(correctAnswer)) {
      resolveCorrect();
    }
  }

  function handleAnswerKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key !== 'Enter' || !typedAnswer.trim() || isResolved) {
      return;
    }

    event.preventDefault();
    resolveWrong();
  }

  return (
    <>
      <div className="quiz__prompt">
        <QuizPrompt isAnimated={isActive} onHintPeek={onHintPeek} question={question} showHints={showHints} />
      </div>

      <label
        className={classNames('quiz__answer-line', {
          'quiz__answer-line--wrong': isWrong,
        })}
      >
        <span className="sr-only">Resposta</span>
        <span className="answer-display" aria-hidden="true">
          {typedAnswer ? (
            <span
              className={classNames('answer-text', {
                'answer-text--wrong': isWrong,
              })}
            >
              {typedAnswer}
            </span>
          ) : (
            <span className="answer-placeholder">escreve só forma verbal</span>
          )}
          {isCorrect && <span className="check">✓</span>}
          {isWrong && correctAnswer}
        </span>

        <span className="quiz__answer">
          <input
            autoComplete="off"
            autoFocus={autoFocus}
            inputMode="text"
            readOnly={!isActive || isResolved}
            ref={inputRef}
            spellCheck="false"
            type="text"
            value={typedAnswer}
            onChange={handleAnswerChange}
            onKeyDown={handleAnswerKeyDown}
          />
        </span>
      </label>
    </>
  );
}
