import { quests, ui, type Chapter } from '../content';
import type { DetailSection } from '../components/DetailPanel';
import { chapterFor, chapterSteps, type ScreenId } from '../nav/screens';

export interface DetailContent {
  heading: string;
  sections: DetailSection[];
}

function chapterDetails(chapter: Chapter, step: number, beat: number | null): DetailContent {
  const beatData = beat === null ? undefined : chapter.beats?.[beat];
  if (beatData) {
    return { heading: chapter.company, sections: [{ title: `${beatData.number} · ${beatData.label}`, lines: beatData.details }] };
  }

  const s = ui.sections;
  const sections: DetailSection[] = [];
  const steps = chapterSteps(chapter);
  const current = steps[Math.min(step, steps.length - 1)] ?? { kind: 'setting' as const };
  switch (current.kind) {
    case 'setting':
      sections.push({ title: s.setting, lines: chapter.setting.details });
      break;
    case 'challenge':
      sections.push({ title: s.challenge, lines: chapter.challenge.details });
      break;
    case 'quest':
      sections.push({ title: s.questComplete, lines: chapter.questComplete.details });
      sections.push({ title: s.party, lines: chapter.party.details });
      break;
    case 'beat': {
      const b = chapter.beats?.[current.index];
      if (b) sections.push({ title: `${b.number} · ${b.label}`, lines: b.details });
      if (current.index === (chapter.beats?.length ?? 0) - 1) {
        sections.push({ title: s.party, lines: chapter.party.details });
      }
      break;
    }
    case 'boss':
      sections.push({ title: chapter.boss.name, lines: chapter.boss.threat.details });
      break;
    case 'levelUp': {
      const { boss } = chapter;
      if (boss.carriesForward) sections.push({ title: s.carriesForward, lines: boss.openQuestion.details });
      else sections.push({ title: s.howBeaten, lines: boss.howBeaten.details });
      sections.push({ title: s.skillsUnlocked, lines: chapter.skillsUnlocked.details });
      break;
    }
  }
  return { heading: chapter.company, sections };
}

/** Detail-panel content for the current position, or null when the screen has none. */
export function detailsFor(screenId: ScreenId, step: number, beat: number | null): DetailContent | null {
  if (screenId === 'quests') {
    return {
      heading: ui.screenNames.quests,
      sections: [{ title: ui.quests.heading, lines: quests.flatMap((q) => q.details) }],
    };
  }
  const chapter = chapterFor(screenId);
  return chapter ? chapterDetails(chapter, step, beat) : null;
}
