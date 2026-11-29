import { quests, ui, type Chapter } from '../content';
import type { DetailSection } from '../components/DetailPanel';
import { CHAPTER_STEP, chapterFor, type ScreenId } from '../nav/screens';

export interface DetailContent {
  heading: string;
  sections: DetailSection[];
}

function chapterDetails(chapter: Chapter, step: number, beat: number | null): DetailContent {
  const beatData = beat === null ? undefined : chapter.beats?.[beat];
  if (beatData) return { heading: beatData.label, sections: [{ title: beatData.label, lines: beatData.details }] };

  const s = ui.sections;
  const sections: DetailSection[] = [];
  switch (step) {
    case CHAPTER_STEP.scene:
      sections.push({ title: s.setting, lines: chapter.setting.details });
      sections.push({ title: s.challenge, lines: chapter.challenge.details });
      break;
    case CHAPTER_STEP.quest:
      if (chapter.beats) {
        chapter.beats.forEach((b) => sections.push({ title: `${b.number} · ${b.label}`, lines: b.details }));
      } else {
        sections.push({ title: s.questComplete, lines: chapter.questComplete.details });
      }
      sections.push({ title: s.party, lines: chapter.party.details });
      break;
    case CHAPTER_STEP.boss:
      sections.push({ title: chapter.boss.name, lines: chapter.boss.threat.details });
      break;
    default: {
      const { boss } = chapter;
      if (boss.carriesForward) sections.push({ title: s.carriesForward, lines: boss.openQuestion.details });
      else sections.push({ title: s.howBeaten, lines: boss.howBeaten.details });
      sections.push({ title: s.skillsUnlocked, lines: chapter.skillsUnlocked.details });
    }
  }
  return { heading: chapter.company, sections };
}

/** Detail-panel content for the current position, or null when the screen has none. */
export function detailsFor(screenId: ScreenId, step: number, beat: number | null): DetailContent | null {
  if (screenId === 'quests') {
    return {
      heading: ui.screenNames.quests,
      sections: [{ title: ui.screenNames.quests, lines: quests.flatMap((q) => q.details) }],
    };
  }
  const chapter = chapterFor(screenId);
  return chapter ? chapterDetails(chapter, step, beat) : null;
}
