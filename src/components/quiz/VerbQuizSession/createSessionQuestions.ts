import { createQuizStream } from '../../../data/quizStream.ts';
import type { QuizVerbType, VerbQuizQuestion, VerbTimeShortName } from '../../../data/verbTypes.ts';
import type { LeitnerState } from '../../../services/leitner.ts';

const sessionQuestionLimit = 60;

/**
 * Freezes the question list for one session: due questions first (in shuffled
 * stream order), then never-seen questions, capped at the session limit.
 */
export function createSessionQuestions(
  leitnerState: LeitnerState,
  quizVerbType: QuizVerbType,
  quizVerbTimes: readonly VerbTimeShortName[]
): readonly VerbQuizQuestion[] {
  const selectedVerbTimes = new Set(quizVerbTimes);
  const quizStream = createQuizStream(quizVerbType);
  const dueQuestions: VerbQuizQuestion[] = [];
  const newQuestions: VerbQuizQuestion[] = [];

  quizStream.forEach((quiz) => {
    if (!selectedVerbTimes.has(quiz.time.shortName)) {
      return;
    }

    const progress = leitnerState.getItemProgress(quiz);

    if (!progress) {
      newQuestions.push(quiz);
      return;
    }

    if (Date.now() >= progress.due) {
      dueQuestions.push(quiz);
    }
  });

  return [...dueQuestions, ...newQuestions].slice(0, sessionQuestionLimit);
}
