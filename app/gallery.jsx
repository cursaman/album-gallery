'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const featuredCount = 22;
const shuffle = items => {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
};

export default function Gallery({ photos }) {
  const [expanded, setExpanded] = useState(false);
  const [activePosition, setActivePosition] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [displayOrder, setDisplayOrder] = useState(() => Array.from({ length: photos.length }, (_, index) => index));
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const orderedPhotos = displayOrder.map((index, position) => ({ photo: photos[index], index, position }));
  const openPhoto = position => { setActivePosition(position); setIsPlaying(true); };
  const closePhoto = () => { setActivePosition(null); setIsPlaying(false); };

  useEffect(() => {
    setDisplayOrder(shuffle(Array.from({ length: photos.length }, (_, index) => index)));
  }, [photos.length]);

  useEffect(() => {
    if (activePosition === null) return;
    previousFocusRef.current = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleKeyDown = event => {
      if (event.key === 'Escape') closePhoto();
      if (event.key === 'ArrowRight') setActivePosition(position => (position + 1) % photos.length);
      if (event.key === 'ArrowLeft') setActivePosition(position => (position - 1 + photos.length) % photos.length);
      if (event.key === 'Tab') {
        const buttons = [...document.querySelectorAll('.lightbox button')];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [activePosition === null, photos.length]);

  useEffect(() => {
    if (activePosition === null || !isPlaying) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setActivePosition(position => (position + 1) % photos.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [activePosition === null, isPlaying, photos.length]);

  const activePhoto = activePosition === null ? null : orderedPhotos[activePosition];

  const renderGrid = (items, className) => <div className={`grid ${className}`}>{items.map(({ photo: [file, title, description], index, position }) =>
    <figure key={file}>
      <button className="photoButton" type="button" onClick={() => openPhoto(position)} aria-label={`${title} 크게 보기`}>
        <Image src={`/images/${file}`} alt={description} width={1254} height={1254} sizes="(max-width: 560px) 90vw, (max-width: 800px) 45vw, 30vw" priority={index === 0} />
      </button>
      <figcaption><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{title}</strong><p>{description}</p></div></figcaption>
    </figure>
  )}</div>;

  return <>
    {expanded ? renderGrid(orderedPhotos, 'gridExpanded') : renderGrid(orderedPhotos.slice(0, featuredCount), 'gridFeatured')}
    <div className="galleryActions"><button type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded}>{expanded ? '대표 사진만 보기' : `전체 ${photos.length}장 보기`}</button><button type="button" onClick={() => { setExpanded(true); openPhoto(0); }}>3초 슬라이드쇼 시작</button></div>
    {activePhoto && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${activePhoto.photo[1]} 사진 크게 보기`} onMouseDown={event => { if (event.target === event.currentTarget) closePhoto(); }}>
      <button ref={closeButtonRef} className="lightboxClose" type="button" onClick={closePhoto} aria-label="사진 닫기">×</button>
      <button className="lightboxNav" type="button" onClick={() => setActivePosition((activePosition - 1 + photos.length) % photos.length)} aria-label="이전 사진">‹</button>
      <div className="lightboxContent"><div className="lightboxImage"><Image src={`/images/${activePhoto.photo[0]}`} alt={activePhoto.photo[2]} fill sizes="(max-width: 700px) 100vw, 85vw" /></div><div className="lightboxCaption"><span>슬라이드 {activePosition + 1} / {photos.length} · 사진 {String(activePhoto.index + 1).padStart(2, '0')}</span><strong>{activePhoto.photo[1]}</strong><p>{activePhoto.photo[2]}</p><button className="playToggle" type="button" onClick={() => setIsPlaying(value => !value)} aria-label={isPlaying ? '슬라이드쇼 일시정지' : '슬라이드쇼 재생'}>{isPlaying ? 'Ⅱ 일시정지' : '▶ 재생'} <small>3초 간격</small></button></div></div>
      <button className="lightboxNav" type="button" onClick={() => setActivePosition((activePosition + 1) % photos.length)} aria-label="다음 사진">›</button>
    </div>}
  </>;
}
