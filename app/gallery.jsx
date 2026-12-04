'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const featuredIndexes = [0, 4, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 198, 199];

export default function Gallery({ photos }) {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const featuredPhotos = featuredIndexes.map(index => ({ photo: photos[index], index }));
  const firstChapter = photos.slice(0, 20).map((photo, index) => ({ photo, index }));
  const secondChapter = photos.slice(20, 40).map((photo, position) => ({ photo, index: position + 20 }));
  const thirdChapter = photos.slice(40, 60).map((photo, position) => ({ photo, index: position + 40 }));
  const fourthChapter = photos.slice(60, 80).map((photo, position) => ({ photo, index: position + 60 }));
  const fifthChapter = photos.slice(80, 100).map((photo, position) => ({ photo, index: position + 80 }));
  const sixthChapter = photos.slice(100, 120).map((photo, position) => ({ photo, index: position + 100 }));
  const seventhChapter = photos.slice(120, 140).map((photo, position) => ({ photo, index: position + 120 }));
  const eighthChapter = photos.slice(140, 160).map((photo, position) => ({ photo, index: position + 140 }));
  const ninthChapter = photos.slice(160, 180).map((photo, position) => ({ photo, index: position + 160 }));
  const tenthChapter = photos.slice(180).map((photo, position) => ({ photo, index: position + 180 }));
  const openPhoto = index => { setActiveIndex(index); setIsPlaying(true); };
  const closePhoto = () => { setActiveIndex(null); setIsPlaying(false); };

  useEffect(() => {
    if (activeIndex === null) return;
    previousFocusRef.current = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleKeyDown = event => {
      if (event.key === 'Escape') closePhoto();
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

  useEffect(() => {
    if (activeIndex === null || !isPlaying) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setActiveIndex(index => (index + 1) % photos.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [activeIndex === null, isPlaying, photos.length]);

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  const renderGrid = (items, className) => <div className={`grid ${className}`}>{items.map(({ photo: [file, title, description], index }) =>
    <figure key={file}>
      <button className="photoButton" type="button" onClick={() => openPhoto(index)} aria-label={`${title} 크게 보기`}>
        <Image src={`/images/${file}`} alt={description} width={1254} height={1254} sizes="(max-width: 560px) 90vw, (max-width: 800px) 45vw, 30vw" priority={index === 0} />
      </button>
      <figcaption><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{title}</strong><p>{description}</p></div></figcaption>
    </figure>
  )}</div>;

  return <>
    {expanded ? <>
      {renderGrid(firstChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER TWO</span><h3>다시, 빛을 향해</h3><p>또 다른 밤의 풍경에서 아침까지.</p></div>
      {renderGrid(secondChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER THREE</span><h3>빛이 머무는 곳</h3><p>별빛이 사라지고 아침이 천천히 시작됩니다.</p></div>
      {renderGrid(thirdChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER FOUR</span><h3>다시 찾아온 아침</h3><p>마지막 밤을 지나 또 하나의 햇살에 닿습니다.</p></div>
      {renderGrid(fourthChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER FIVE</span><h3>밤이 끝난 자리</h3><p>가장 어두운 장면에서 가장 밝은 바다까지.</p></div>
      {renderGrid(fifthChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER SIX</span><h3>빛이 다시 시작되는 곳</h3><p>고요한 밤을 지나, 새로운 아침의 풍경으로.</p></div>
      {renderGrid(sixthChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER SEVEN</span><h3>바다 너머의 아침</h3><p>다시 찾아온 밤을 지나, 햇살이 머무는 곳까지.</p></div>
      {renderGrid(seventhChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER EIGHT</span><h3>햇살이 닿는 풍경</h3><p>젖은 밤의 길 끝에서, 다시 바다와 아침을 만납니다.</p></div>
      {renderGrid(eighthChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">CHAPTER NINE</span><h3>다시 빛나는 수평선</h3><p>깊은 밤을 건너 꽃과 바다가 기다리는 아침으로.</p></div>
      {renderGrid(ninthChapter, 'gridExpanded')}
      <div className="chapterDivider"><span className="eyebrow">FINAL CHAPTER</span><h3>빛으로 남은 바다</h3><p>비 내린 밤에서 온전한 아침의 수평선까지.</p></div>
      {renderGrid(tenthChapter, 'gridExpanded')}
    </> : renderGrid(featuredPhotos, 'gridFeatured')}
    <div className="galleryActions"><button type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded}>{expanded ? '대표 사진만 보기' : `전체 ${photos.length}장 보기`}</button><button type="button" onClick={() => { setExpanded(true); openPhoto(0); }}>3초 슬라이드쇼 시작</button></div>
    {activePhoto && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${activePhoto[1]} 사진 크게 보기`} onMouseDown={event => { if (event.target === event.currentTarget) closePhoto(); }}>
      <button ref={closeButtonRef} className="lightboxClose" type="button" onClick={closePhoto} aria-label="사진 닫기">×</button>
      <button className="lightboxNav" type="button" onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)} aria-label="이전 사진">‹</button>
      <div className="lightboxContent"><div className="lightboxImage"><Image src={`/images/${activePhoto[0]}`} alt={activePhoto[2]} fill sizes="(max-width: 700px) 100vw, 85vw" /></div><div className="lightboxCaption"><span>{String(activeIndex + 1).padStart(2, '0')} / {photos.length}</span><strong>{activePhoto[1]}</strong><p>{activePhoto[2]}</p><button className="playToggle" type="button" onClick={() => setIsPlaying(value => !value)} aria-label={isPlaying ? '슬라이드쇼 일시정지' : '슬라이드쇼 재생'}>{isPlaying ? 'Ⅱ 일시정지' : '▶ 재생'} <small>3초 간격</small></button></div></div>
      <button className="lightboxNav" type="button" onClick={() => setActiveIndex((activeIndex + 1) % photos.length)} aria-label="다음 사진">›</button>
    </div>}
  </>;
}
