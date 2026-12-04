'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const scenes = [
  { number: 1, file: '01-moonlit-sea.png', title: '달빛 바다', alt: '비 내리는 창 너머의 달빛 바다', eyebrow: 'NIGHT / SEA', line: '밤이 지나고 남은 빛.', detail: '달빛이 머무는 바다에서 이야기가 시작됩니다.' },
  { number: 20, file: '20-album-photo.png', title: '등대', alt: '어두운 바다를 비추는 등대', eyebrow: 'NIGHT / LIGHT', line: '멀리서도 길을 잃지 않도록.', detail: '어두운 바다 끝에 작은 빛 하나가 남아 있습니다.' },
  { number: 40, file: '40-album-photo.png', title: '수평선으로 난 길', alt: '풀 사이 길 끝에 빛나는 바다', eyebrow: 'DAWN / PATH', line: '빛을 향해 걷는 시간.', detail: '작은 길 끝에서 새로운 아침을 만납니다.' },
  { number: 60, file: '60-album-photo.png', title: '아침 승강장', alt: '햇살이 드는 빈 아침 승강장', eyebrow: 'MORNING / JOURNEY', line: '다음 장면이 기다리는 곳.', detail: '비가 그친 승강장에 첫 햇살이 내려앉습니다.' },
  { number: 80, file: '80-album-photo.png', title: '비 갠 만', alt: '구름 사이 햇살이 퍼지는 잔잔한 만', eyebrow: 'MORNING / SEA', line: '비가 그치면 바다가 빛납니다.', detail: '구름 사이로 열린 햇살을 따라가 보세요.' },
  { number: 100, file: '100-album-photo.png', title: '마지막 빛', alt: '구름이 열린 아침 바다', eyebrow: 'DAWN / HORIZON', line: '끝이라고 생각한 곳에서.', detail: '또 하나의 수평선이 조용히 열립니다.' },
  { number: 120, file: '120-album-photo.png', title: '새로운 수평선', alt: '꽃 핀 절벽 너머 아침 바다', eyebrow: 'LIGHT / HORIZON', line: '오늘의 빛은 조금 다르게.', detail: '꽃 핀 절벽 너머 새로운 바다가 펼쳐집니다.' },
  { number: 140, file: '140-album-photo.png', title: '등대 정원의 아침', alt: '꽃 핀 등대 정원과 밝은 바다', eyebrow: 'MORNING / GARDEN', line: '바람이 꽃잎을 깨우는 아침.', detail: '등대 정원에서 바다의 하루가 시작됩니다.' },
  { number: 160, file: '160-album-photo.png', title: '아침의 등대 정원', alt: '꽃 핀 정원의 등대와 밝은 수평선', eyebrow: 'LIGHT / GARDEN', line: '고요한 풍경에 빛이 닿으면.', detail: '익숙한 바다도 새로운 장면이 됩니다.' },
  { number: 180, file: '180-album-photo.png', title: '황금빛 수평선', alt: '꽃 핀 절벽 너머 황금빛 아침 바다', eyebrow: 'SUNRISE / SEA', line: '밤을 건너 도착한 풍경.', detail: '꽃 핀 절벽에서 아침의 바다를 바라봅니다.' },
  { number: 200, file: '200-album-photo.png', title: '빛으로 남은 바다', alt: '꽃 핀 곶 너머 황금빛 수평선', eyebrow: 'AFTERGLOW / SEA', line: '빛은 오래도록 남습니다.', detail: '넓은 수평선 위로 오늘의 이야기가 펼쳐집니다.' },
];

export default function Hero({ photoCount }) {
  const [sceneIndex, setSceneIndex] = useState(0);

  useEffect(() => {
    let previous = -1;
    try {
      const saved = window.sessionStorage.getItem('afterglow-hero');
      if (saved !== null) previous = Number(saved);
    } catch {
      // Storage can be unavailable in private browser contexts.
    }
    const hasPrevious = Number.isInteger(previous) && previous >= 0 && previous < scenes.length;
    const pick = Math.floor(Math.random() * (scenes.length - (hasPrevious ? 1 : 0)));
    const next = hasPrevious && pick >= previous ? pick + 1 : pick;
    setSceneIndex(next);
    try {
      window.sessionStorage.setItem('afterglow-hero', String(next));
    } catch {
      // The hero still changes when storage is unavailable.
    }
  }, []);

  const scene = scenes[sceneIndex];

  return <header id="top" className="hero">
    <Image className="heroImage" src={`/images/${scene.file}`} alt={scene.alt} fill priority sizes="100vw" />
    <div className="heroContent"><span className="eyebrow">{scene.eyebrow} · GENERATED VISUAL ALBUM</span><h1>AFTERGLOW</h1><p>{scene.line}<br />{scene.detail}<br />생성한 {photoCount}장의 이미지로 엮은 비주얼 앨범.</p><a className="button" href="#gallery">갤러리 보기</a></div>
    <span className="heroCredit">{String(scene.number).padStart(2, '0')} / {photoCount} &nbsp; {scene.title}</span>
  </header>;
}
