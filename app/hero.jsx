'use client';

import Image from 'next/image';
import { useRandomPhoto } from './use-random-photo';

export default function Hero({ photos }) {
  const index = useRandomPhoto(photos.length, 'afterglow-hero');
  const [file, title, description] = photos[index];

  return <header id="top" className="hero">
    <Image className="heroImage" src={`/images/${file}`} alt={description} fill priority sizes="100vw" />
    <div className="heroContent"><span className="eyebrow">GENERATED VISUAL ALBUM · PHOTO {String(index + 1).padStart(2, '0')}</span><h1>AFTERGLOW</h1><p>{title}<br />{description}<br />생성한 {photos.length}장의 이미지로 엮은 비주얼 앨범.</p><a className="button" href="#gallery">갤러리 보기</a></div>
    <span className="heroCredit">{String(index + 1).padStart(2, '0')} / {photos.length} &nbsp; {title}</span>
  </header>;
}
