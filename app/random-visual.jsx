'use client';

import Image from 'next/image';
import { useRandomPhoto } from './use-random-photo';

export function StoryVisual({ photos }) {
  const index = useRandomPhoto(photos.length, 'afterglow-story');
  const [file, title, description] = photos[index];
  return <div className="storyVisual"><Image src={`/images/${file}`} alt={description} fill sizes="(max-width: 800px) 100vw, 50vw" /><span>{title}</span></div>;
}

export function EndingVisual({ photos }) {
  const index = useRandomPhoto(photos.length, 'afterglow-ending');
  const [file, title, description] = photos[index];
  return <section className="ending" aria-label="비주얼 앨범의 마지막 장면">
    <Image src={`/images/${file}`} alt={description} fill sizes="100vw" />
    <div><span className="eyebrow">PHOTO {String(index + 1).padStart(2, '0')} / {photos.length}</span><h2>다시 만나는,<br />새로운 장면.</h2><p>AFTERGLOW · {title}</p></div>
  </section>;
}
