import { useCallback, useId, useRef, useState } from 'react';

import type { QuizVerbType, VerbTimeShortName } from '../../data/verbTypes.ts';
import { useOutsideDismiss } from '../../hooks/useOutsideDismiss.ts';
import DockButton from './DockButton.tsx';
import QuizSettingsPopover from './QuizSettingsPopover.tsx';

interface SettingsButtonProps {
  onQuizVerbTimesChange(nextQuizVerbTimes: readonly VerbTimeShortName[]): void;
  onQuizVerbTypeChange(nextQuizVerbType: QuizVerbType): void;
  quizVerbTimes: readonly VerbTimeShortName[];
  quizVerbType: QuizVerbType;
}

export default function SettingsButton({
  onQuizVerbTimesChange,
  onQuizVerbTypeChange,
  quizVerbTimes,
  quizVerbType,
}: SettingsButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement | null>(null);
  const popoverId = useId();
  const closeSettings = useCallback(() => setIsOpen(false), []);

  useOutsideDismiss(settingsRef, isOpen, closeSettings);

  return (
    <div className="settings" ref={settingsRef}>
      {isOpen && (
        <QuizSettingsPopover
          id={popoverId}
          onQuizVerbTimesChange={onQuizVerbTimesChange}
          onQuizVerbTypeChange={onQuizVerbTypeChange}
          quizVerbTimes={quizVerbTimes}
          quizVerbType={quizVerbType}
        />
      )}
      <DockButton
        isPopoverOpen={isOpen}
        label="definições"
        popoverId={popoverId}
        onClick={() => setIsOpen((nextIsOpen) => !nextIsOpen)}
      >
        <path d="M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Z" />
        <path d="m19.1 13.4.1-1.4-.1-1.4 2-1.5-2-3.4-2.5 1a9.3 9.3 0 0 0-2.4-1.4L13.8 2h-3.7l-.4 3.3a9.3 9.3 0 0 0-2.4 1.4l-2.5-1-2 3.4 2 1.5-.1 1.4.1 1.4-2 1.5 2 3.4 2.5-1a9.3 9.3 0 0 0 2.4 1.4l.4 3.3h3.7l.4-3.3a9.3 9.3 0 0 0 2.4-1.4l2.5 1 2-3.4-2-1.5Z" />
      </DockButton>
    </div>
  );
}
