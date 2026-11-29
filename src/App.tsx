import { chapters } from './content';
import { DetailPanel } from './components/DetailPanel';
import { Hud } from './components/Hud';
import { KeyHints } from './components/KeyHints';
import { NavControls } from './components/NavControls';
import { Stage } from './components/Stage';
import { NavProvider, useNav } from './nav/NavContext';
import type { ScreenId } from './nav/screens';
import { CharacterSheet } from './screens/CharacterSheet';
import { Chapter } from './screens/Chapter';
import { detailsFor } from './screens/details';
import { Final } from './screens/Final';
import { Quests } from './screens/Quests';
import { Rewind } from './screens/Rewind';
import { SideQuests } from './screens/SideQuests';
import { Title } from './screens/Title';

function ScreenView({ id }: { id: ScreenId }) {
  switch (id) {
    case 'title':
      return <Title />;
    case 'character':
      return <CharacterSheet />;
    case 'quests':
      return <Quests />;
    case 'rewind':
      return <Rewind />;
    case 'chapter-1':
      return <Chapter chapter={chapters[0]} />;
    case 'chapter-2':
      return <Chapter chapter={chapters[1]} />;
    case 'chapter-3':
      return <Chapter chapter={chapters[2]} />;
    case 'final':
      return <Final />;
    case 'side-quests':
      return <SideQuests />;
  }
}

function Shell() {
  const nav = useNav();
  const details = nav.expanded ? detailsFor(nav.screenId, nav.step, nav.expandedBeat) : null;
  return (
    <Stage onAdvance={nav.next}>
      {nav.screenId !== 'title' && <Hud />}
      <ScreenView key={nav.screenId} id={nav.screenId} />
      {details && <DetailPanel heading={details.heading} sections={details.sections} onClose={nav.collapse} />}
      <KeyHints visible={nav.hintsVisible} />
      <NavControls />
    </Stage>
  );
}

export function App() {
  return (
    <NavProvider>
      <Shell />
    </NavProvider>
  );
}
