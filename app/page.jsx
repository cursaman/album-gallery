const photos = [
  ['01-moonlit-sea.png', '달빛 바다', '빗방울 맺힌 창 너머로 달빛이 바다에 번집니다.'],
  ['02-rooftop.png', '옥상', '도시의 불빛이 켜지는 시간, 옥상에 잠시 머뭅니다.'],
  ['03-neon-street.png', '밤거리', '비가 그친 거리 위로 네온빛이 길게 흐릅니다.'],
  ['04-dusk-flowers.png', '들꽃', '보랏빛 저녁 하늘 아래 작은 꽃들이 흔들립니다.'],
  ['05-sunrise-ocean.png', '새벽 바다', '수평선의 첫 빛이 고요한 바다를 깨웁니다.'],
  ['06-album-photo.png', '항구의 자전거', '안개 낀 항구 난간에 자전거 한 대가 기대어 있습니다.'],
  ['07-album-photo.png', '바닷가 모텔', '어두운 해안가에 창 하나만 따뜻하게 빛납니다.'],
  ['08-album-photo.png', '마지막 열차 후', '사람이 떠난 승강장에 노란 조명만 남았습니다.'],
  ['09-album-photo.png', '해안도로', '젖은 길을 따라 먼 차의 불빛이 다가옵니다.'],
  ['10-album-photo.png', '열린 창', '커튼 사이로 푸른 새벽빛이 방 안에 스며듭니다.'],
  ['11-album-photo.png', '멈춘 관람차', '문 닫은 놀이공원 위로 저녁빛이 천천히 내려앉습니다.'],
  ['12-album-photo.png', '초승달 들판', '달 아래 풀들이 바람의 방향을 따라 기웁니다.'],
  ['13-album-photo.png', '빗속의 공중전화', '가로등 아래 오래된 전화기가 조용히 밤을 지킵니다.'],
  ['14-album-photo.png', '빈자리', '촛불이 켜진 식탁에 비어 있는 의자 하나가 보입니다.'],
  ['15-album-photo.png', '바다로 가는 계단', '작은 등불을 따라 내려가면 밤바다가 펼쳐집니다.'],
  ['16-album-photo.png', '뒷좌석의 꽃', '낡은 차의 뒷좌석에 마른 꽃다발이 놓여 있습니다.'],
  ['17-album-photo.png', '새벽의 배', '안개 낀 수면 위로 첫 배가 천천히 지나갑니다.'],
  ['18-album-photo.png', '저녁의 수영장', '비어 있는 수영장이 보랏빛 하늘을 담고 있습니다.'],
  ['19-album-photo.png', '아침의 발코니', '빈 의자 너머로 밤을 지나온 바다와 해가 보입니다.'],
  ['20-album-photo.png', '등대', '등대의 불빛이 어두운 바다 끝까지 닿습니다.'],
];

export default function Home() {
  return <>
    <nav className="nav"><a className="brand" href="#top">AFTERGLOW</a><a href="#gallery">사진 보기</a></nav>
    <header id="top" className="hero">
      <div className="heroContent"><span className="eyebrow">ALBUM VISUAL SERIES</span><h1>AFTERGLOW</h1><p>밤이 지나고 남은 빛.<br />스무 장의 장면으로 이어지는 앨범 이야기.</p><a className="button" href="#gallery">갤러리 보기</a></div>
      <span className="heroCredit">01 / 20 &nbsp; 달빛 바다</span>
    </header>
    <main id="gallery" className="gallery"><div className="sectionIntro"><span className="eyebrow">THE VISUALS</span><h2>밤에서 아침으로</h2><p>고요한 바다와 도시의 불빛, 그리고 다시 찾아온 아침.</p></div>
      <div className="grid">{photos.map(([file, title, description], index) => <figure className={index % 5 === 0 ? 'wide' : ''} key={file}><a href={`/images/${file}`} target="_blank" rel="noopener noreferrer" aria-label={`${title} 원본 사진 열기`}><img src={`/images/${file}`} alt={description} loading={index < 3 ? 'eager' : 'lazy'} /></a><figcaption><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{title}</strong><p>{description}</p></div></figcaption></figure>)}</div>
    </main>
    <footer><span>AFTERGLOW</span><span>Album gallery concept · 2026</span></footer>
  </>;
}
