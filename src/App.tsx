import { Content } from './components/Content';
import { Hero } from './components/Hero';
import { Hud } from './components/Hud';
import { KeyHints } from './components/KeyHints';
import { Stage } from './components/Stage';
import { NavProvider, useNav } from './nav/NavContext';

function Shell() {
  const nav = useNav();
  return (
    <Stage onAdvance={nav.next}>
      {/* Mounted once and never unmounted: the cover moves into the hero column. */}
      <Hero />
      <Hud />
      <Content />
      <KeyHints visible={nav.hintsVisible} />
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
