import Gallery from './gallery';
import Image from 'next/image';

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
      <Image className="heroImage" src="/images/01-moonlit-sea.png" alt="비 내리는 창 너머의 달빛 바다" fill priority sizes="100vw" />
      <div className="heroContent"><span className="eyebrow">GENERATED VISUAL ALBUM</span><h1>AFTERGLOW</h1><p>밤이 지나고 남은 빛.<br />생성한 스무 장의 이미지로 엮은 비주얼 앨범.</p><a className="button" href="#gallery">갤러리 보기</a></div>
      <span className="heroCredit">01 / 20 &nbsp; 달빛 바다</span>
    </header>
    <section className="story" aria-labelledby="story-title">
      <div className="storyCopy">
        <span className="eyebrow">A JOURNEY IN TWENTY IMAGES</span>
        <h2 id="story-title">밤의 끝에서<br /><em>빛을 만나다.</em></h2>
        <p>비 내리는 창에서 시작해, 잠든 도시와 바다를 지나 첫 햇살에 닿습니다. 서로 다른 스무 장면이 하나의 긴 밤처럼 이어집니다.</p>
        <div className="storyChapters"><span>밤</span><span>도시</span><span>새벽</span><span>빛</span></div>
      </div>
      <div className="storyVisual"><Image src="/images/16-album-photo.png" alt="차 뒷좌석의 꽃다발과 창밖의 저녁 도시" fill sizes="(max-width: 800px) 100vw, 50vw" /><span>밤이 남긴 장면들</span></div>
    </section>
    <main id="gallery" className="gallery"><div className="sectionIntro"><span className="eyebrow">THE VISUALS</span><h2>밤에서 아침으로</h2><p>고요한 바다와 도시의 불빛, 그리고 다시 찾아온 아침.</p></div>
      <Gallery photos={photos} />
    </main>
    <footer><span>AFTERGLOW</span><span>생성 이미지로 만든 비주얼 앨범</span></footer>
  </>;
}
