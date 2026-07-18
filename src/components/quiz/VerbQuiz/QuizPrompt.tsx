import { useMemo } from 'react';
import classNames from 'classnames';

import type { VerbQuizQuestion } from '../../../data/verbTypes.ts';
import { useTypewriter } from './useTypewriter.ts';

const promptAnimationSpeed = 22.5;

type PromptPart = {
  className?: string;
  hint?: string;
  muted?: boolean;
  text: string;
};

type PromptProps = {
  onHintPeek?: () => void;
  parts: PromptPart[];
};

interface QuizPromptProps {
  isAnimated: boolean;
  onHintPeek?: () => void;
  question: VerbQuizQuestion;
  showHints: boolean;
}

function getPromptParts(question: VerbQuizQuestion, showHints: boolean): PromptPart[] {
  const { infinitiveForm, subjectFull, time, translations } = question;
  const translationHint = showHints ? translations.join(', ') : undefined;

  return [
    { text: `${subjectFull} ` },
    { text: '+', muted: true },
    { text: ' ' },
    { hint: translationHint, text: infinitiveForm },
    { text: ' ' },
    { text: '/', muted: true },
    { className: `tense-label tense-label--${time.shortName}`, text: ` ${time.fullName}` },
  ];
}

function getPromptPartClassName(part: PromptPart): string | undefined {
  return classNames(part.className, {
    muted: part.muted,
    'prompt-part--hint': part.hint,
  });
}

function slicePromptParts(parts: PromptPart[], visibleLength: number): PromptPart[] {
  return parts.reduce(
    (result, part) => {
      const availableCharacters = Math.max(visibleLength - result.consumedCharacters, 0);
      const visibleText = part.text.slice(0, availableCharacters);

      return {
        consumedCharacters: result.consumedCharacters + part.text.length,
        items: visibleText ? result.items.concat({ ...part, text: visibleText }) : result.items,
      };
    },
    { consumedCharacters: 0, items: [] as PromptPart[] }
  ).items;
}

function PromptPartSpans({ onHintPeek, parts }: PromptProps) {
  return (
    <>
      {parts.map((part, index) => (
        <span
          className={getPromptPartClassName(part)}
          data-hint={part.hint}
          key={index}
          onPointerEnter={part.hint ? onHintPeek : undefined}
        >
          {part.text}
        </span>
      ))}
    </>
  );
}

function AnimatedPrompt({ onHintPeek, parts }: PromptProps) {
  const text = useMemo(() => parts.map((part) => part.text).join(''), [parts]);
  const visibleLength = useTypewriter(text, promptAnimationSpeed);
  const visibleParts = useMemo(() => slicePromptParts(parts, visibleLength), [parts, visibleLength]);

  return (
    <p aria-label={text}>
      <PromptPartSpans onHintPeek={onHintPeek} parts={visibleParts} />
      {visibleLength < text.length && <span className="typing-caret" aria-hidden="true" />}
    </p>
  );
}

function StaticPrompt({ onHintPeek, parts }: PromptProps) {
  return (
    <p>
      <PromptPartSpans onHintPeek={onHintPeek} parts={parts} />
    </p>
  );
}

export default function QuizPrompt({ isAnimated, onHintPeek, question, showHints }: QuizPromptProps) {
  const parts = useMemo(() => getPromptParts(question, showHints), [question, showHints]);

  return isAnimated ? (
    <AnimatedPrompt onHintPeek={onHintPeek} parts={parts} />
  ) : (
    <StaticPrompt onHintPeek={onHintPeek} parts={parts} />
  );
}
