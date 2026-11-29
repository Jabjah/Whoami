import { profile, ui } from '../content';
import { Avatar } from '../art/Avatar';
import { CatalogMotif } from '../art/CatalogMotif';
import './Screen.css';
import './Title.css';

export function Title() {
  return (
    <div className="screen screen--full title">
      <div className="title__art">
        <Avatar stage={3} size={260} />
        <CatalogMotif tier={3} size={180} />
      </div>
      <h1 className="title__name">{profile.name}</h1>
      <p className="title__class">{profile.classLine}</p>
      <p className="title__start">{ui.pressStart}</p>
    </div>
  );
}
