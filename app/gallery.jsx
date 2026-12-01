'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const featuredIndexes = [0, 1, 2, 4, 8, 11, 16, 19];

export default function Gallery({ photos }) {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const visiblePhotos = expanded ? photos.map((photo, index) => ({ photo, index })) : featuredIndexes.map(index => ({ photo: photos[index], index }));

  useEffect(() => {
    if (activeIndex === null) return;
    previousFocusRef.current = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleKeyDown = event => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex(index => (index + 1) % photos.length);
      if (event.key === 'ArrowLeft') setActiveIndex(index => (index - 1 + photos.length) % photos.length);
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
  }, [activeIndex === null, photos.length]);

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  return <>
    <div className={`grid ${expanded ? 'gridExpanded' : 'gridFeatured'}`}>{visiblePhotos.map(({ photo: [file, title, description], index }, position) =>
      <figure key={file}>
        <button className="photoButton" type="button" onClick={() => setActiveIndex(index)} aria-label={`${title} 크게 보기`}>
          <Image src={`/images/${file}`} alt={description} width={1254} height={1254} sizes="(max-width: 560px) 90vw, (max-width: 800px) 45vw, 30vw" priority={position === 0} />
        </button>
        <figcaption><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{title}</strong><p>{description}</p></div></figcaption>
      </figure>
    )}</div>
    <div className="galleryActions"><button type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded}>{expanded ? '대표 사진만 보기' : '전체 20장 보기'}</button></div>
    {activePhoto && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${activePhoto[1]} 사진 크게 보기`} onMouseDown={event => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
      <button ref={closeButtonRef} className="lightboxClose" type="button" onClick={() => setActiveIndex(null)} aria-label="사진 닫기">×</button>
      <button className="lightboxNav" type="button" onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)} aria-label="이전 사진">‹</button>
      <div className="lightboxContent"><div className="lightboxImage"><Image src={`/images/${activePhoto[0]}`} alt={activePhoto[2]} fill sizes="(max-width: 700px) 100vw, 85vw" /></div><div className="lightboxCaption"><span>{String(activeIndex + 1).padStart(2, '0')} / {photos.length}</span><strong>{activePhoto[1]}</strong><p>{activePhoto[2]}</p></div></div>
      <button className="lightboxNav" type="button" onClick={() => setActiveIndex((activeIndex + 1) % photos.length)} aria-label="다음 사진">›</button>
    </div>}
  </>;
}
