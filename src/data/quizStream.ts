import { shuffle } from '../lib/shuffle.ts';
import { a2IrregularVerbs } from './a2IrregularVerbs.ts';
import { a2RegularVerbs } from './a2RegularVerbs.ts';
import { a2VerbTimes } from './verbTime.ts';
import type { QuizVerbType, Verb, VerbQuizQuestion, VerbTimeShortName } from './verbTypes.ts';

function getA2SessionVerbs(verbType: QuizVerbType): readonly Verb[] {
  switch (verbType) {
    case 'regular':
      return a2RegularVerbs;
    case 'irregular':
      return a2IrregularVerbs;
    case 'both':
      return [...a2IrregularVerbs, ...a2RegularVerbs];
  }
}

export function createQuizStream(verbType: QuizVerbType): readonly VerbQuizQuestion[] {
  return shuffle(getA2SessionVerbs(verbType)).flatMap((verb) =>
    Object.entries(verb.times).flatMap(([timeShortName, forms]) =>
      forms.map((form) => ({
        correctAnswer: form.form,
        infinitiveForm: verb.infinitive,
        subjectFull: form.subjectFull,
        subjectShort: form.subjectShort,
        time: a2VerbTimes[timeShortName as VerbTimeShortName],
        translations: verb.translations,
      }))
    )
  );
}
