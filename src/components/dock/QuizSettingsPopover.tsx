import { a2VerbTimes, quizVerbTimeOptions } from '../../data/verbTime.ts';
import type { QuizVerbType, VerbTimeShortName } from '../../data/verbTypes.ts';

const verbTypeOptions = [
  { label: 'regular', value: 'regular' },
  { label: 'irregular', value: 'irregular' },
  { label: 'both', value: 'both' },
] as const;

interface QuizSettingsPopoverProps {
  id: string;
  onQuizVerbTimesChange(nextQuizVerbTimes: readonly VerbTimeShortName[]): void;
  onQuizVerbTypeChange(nextQuizVerbType: QuizVerbType): void;
  quizVerbTimes: readonly VerbTimeShortName[];
  quizVerbType: QuizVerbType;
}

export default function QuizSettingsPopover({
  id,
  onQuizVerbTimesChange,
  onQuizVerbTypeChange,
  quizVerbTimes,
  quizVerbType,
}: QuizSettingsPopoverProps) {
  function handleQuizVerbTimeChange(verbTime: VerbTimeShortName): void {
    const hasVerbTime = quizVerbTimes.includes(verbTime);

    // Keep at least one verb time selected.
    if (hasVerbTime && quizVerbTimes.length === 1) {
      return;
    }

    const nextQuizVerbTimes = hasVerbTime
      ? quizVerbTimes.filter((currentVerbTime) => currentVerbTime !== verbTime)
      : quizVerbTimeOptions.filter(
          (currentVerbTime) => currentVerbTime === verbTime || quizVerbTimes.includes(currentVerbTime)
        );

    onQuizVerbTimesChange(nextQuizVerbTimes);
  }

  return (
    <div className="settings-popover" id={id} aria-label="formas" role="group">
      <div className="settings-popover__section">
        <p className="settings-popover__title">verbos:</p>
        {verbTypeOptions.map((option) => (
          <label className="settings-option" key={option.value}>
            <input
              type="radio"
              name="verb-type"
              value={option.value}
              checked={quizVerbType === option.value}
              onChange={() => onQuizVerbTypeChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      <div className="settings-popover__section">
        <p className="settings-popover__title">tempos:</p>
        {quizVerbTimeOptions.map((verbTime) => (
          <label className="settings-option" key={verbTime}>
            <input
              type="checkbox"
              name="verb-time"
              value={verbTime}
              checked={quizVerbTimes.includes(verbTime)}
              disabled={quizVerbTimes.includes(verbTime) && quizVerbTimes.length === 1}
              onChange={() => handleQuizVerbTimeChange(verbTime)}
            />
            <span>{a2VerbTimes[verbTime].fullName}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
