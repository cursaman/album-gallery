const photos = [
  ['01-moonlit-sea.png', '달빛 바다'],
  ['02-rooftop.png', '옥상'],
  ['03-neon-street.png', '밤거리'],
  ['04-dusk-flowers.png', '들꽃'],
  ['05-sunrise-ocean.png', '새벽 바다'],
  ...Array.from({ length: 15 }, (_, i) => [`${String(i + 6).padStart(2, '0')}-album-photo.png`, `앨범 사진 ${i + 6}`]),
];

export default function Home() {
  return <>
    <nav className="nav"><a className="brand" href="#top">AFTERGLOW</a><a href="#gallery">사진 보기</a></nav>
    <header id="top" className="hero">
      <div className="heroContent"><span className="eyebrow">ALBUM VISUAL SERIES</span><h1>AFTERGLOW</h1><p>밤이 지나고 남은 빛.<br />스무 장의 장면으로 이어지는 앨범 이야기.</p><a className="button" href="#gallery">갤러리 보기</a></div>
      <span className="heroCredit">01 / 20 &nbsp; 달빛 바다</span>
    </header>
    <main id="gallery" className="gallery"><div className="sectionIntro"><span className="eyebrow">THE VISUALS</span><h2>밤에서 아침으로</h2><p>고요한 바다와 도시의 불빛, 그리고 다시 찾아온 아침.</p></div>
      <div className="grid">{photos.map(([file, title], index) => <figure className={index % 5 === 0 ? 'wide' : ''} key={file}><a href={`/images/${file}`} target="_blank" rel="noopener noreferrer" aria-label={`${title} 원본 사진 열기`}><img src={`/images/${file}`} alt={title} loading={index < 3 ? 'eager' : 'lazy'} /></a><figcaption><span>{String(index + 1).padStart(2, '0')}</span>{title}</figcaption></figure>)}</div>
    </main>
    <footer><span>AFTERGLOW</span><span>Album gallery concept · 2026</span></footer>
  </>;
}
