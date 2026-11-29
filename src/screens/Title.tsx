import { profile, ui } from '../content';
import { Avatar } from '../art/Avatar';
import { CatalogMotif } from '../art/CatalogMotif';
import { Caption } from '../components/Comic';
import './story.css';
import './Title.css';

/** Comic cover: name, class line, press start. No sheet. */
export function Title() {
  return (
    <div className="story story--cover title">
      <section className="ink-panel field-sunset title__cover">
        <div className="title__sun" aria-hidden="true" />
        <div className="title__hero">
          <Avatar stage={3} size={520} />
        </div>
        <div className="title__text">
          <h1 className="comic-title title__name">{profile.name}</h1>
          <Caption className="title__class">{profile.classLine}</Caption>
        </div>
        <div className="sys title__motif">
          <CatalogMotif tier={3} size={150} />
        </div>
        <span className="sys title__start mono">▶ {ui.pressStart}</span>
      </section>
    </div>
  );
}
