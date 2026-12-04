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
  ['21-album-photo.png', '빗속의 정류장', '늦은 밤, 빈 정류장의 불빛이 젖은 길을 비춥니다.'],
  ['22-album-photo.png', '창가의 작은 가게', '푸른 거리 한편에서 작은 창이 따뜻하게 빛납니다.'],
  ['23-album-photo.png', '밤의 온실', '젖은 유리 뒤로 잎과 꽃이 달빛을 머금습니다.'],
  ['24-album-photo.png', '부두의 두 의자', '비어 있는 두 자리가 어두운 바다를 마주합니다.'],
  ['25-album-photo.png', '종이비행기', '잠든 도시를 향해 접힌 종이비행기 하나가 놓였습니다.'],
  ['26-album-photo.png', '밤의 세탁소', '텅 빈 세탁소 바닥에 보랏빛 조명이 번집니다.'],
  ['27-album-photo.png', '안개 낀 다리', '강 위의 좁은 다리가 먼 불빛으로 이어집니다.'],
  ['28-album-photo.png', '푸른 방', '간판의 푸른빛이 조용한 방의 천장을 스칩니다.'],
  ['29-album-photo.png', '비 오는 카페', '젖은 탁자에 찻잔과 빈 엽서가 남아 있습니다.'],
  ['30-album-photo.png', '불 꺼진 극장', '상영이 끝난 뒤에도 입구의 전구는 환합니다.'],
  ['31-album-photo.png', '바다로 난 터널', '어두운 터널 끝에서 연보랏빛 새벽 바다가 보입니다.'],
  ['32-album-photo.png', '꽃잎 아래 벤치', '젖은 산책로 위로 꽃잎이 흩날립니다.'],
  ['33-album-photo.png', '새벽 시장', '문 닫힌 항구의 가판대에 불빛이 하나씩 남았습니다.'],
  ['34-album-photo.png', '달 아래 돛단배', '가느다란 달 아래 작은 배가 고요한 물에 머뭅니다.'],
  ['35-album-photo.png', '옥상의 물탱크', '분홍빛 도시와 물탱크가 빗물에 비칩니다.'],
  ['36-album-photo.png', '첫차', '빈 기차 안으로 아침 햇살이 길게 들어옵니다.'],
  ['37-album-photo.png', '이슬 맺힌 꽃밭', '바닷가 들꽃과 풀잎 위에 첫 빛이 앉습니다.'],
  ['38-album-photo.png', '항구의 아침', '고요한 테라스 너머로 아침 항구가 펼쳐집니다.'],
  ['39-album-photo.png', '비 갠 도시', '젖은 지붕 위로 연한 해가 떠오릅니다.'],
  ['40-album-photo.png', '수평선으로 난 길', '풀 사이의 작은 길이 빛나는 바다로 이어집니다.'],
  ['41-album-photo.png', '별빛 관측소', '별이 가득한 하늘 아래 작은 관측소가 서 있습니다.'],
  ['42-album-photo.png', '따뜻한 창', '젖은 계단 끝의 창 하나가 밤을 밝힙니다.'],
  ['43-album-photo.png', '한밤의 운하', '가로등 불빛이 고요한 운하와 배 위에 길게 번집니다.'],
  ['44-album-photo.png', '꺼져 가는 모닥불', '사람이 떠난 해변에 작은 불씨만 남았습니다.'],
  ['45-album-photo.png', '비 내린 꽃가게', '문 닫은 꽃가게 앞에 빗물이 반짝입니다.'],
  ['46-album-photo.png', '푸른 시간의 식당', '빈 길가의 식당 창만 따뜻하게 빛납니다.'],
  ['47-album-photo.png', '숲속의 나무다리', '안개 낀 숲길을 작은 등불이 안내합니다.'],
  ['48-album-photo.png', '밤의 음악', '창가에 놓인 음반과 헤드폰이 조용한 밤을 기다립니다.'],
  ['49-album-photo.png', '바닷가 복도', '긴 복도 끝으로 새벽 바다의 빛이 스며듭니다.'],
  ['50-album-photo.png', '비 오는 전차', '젖은 다리 위로 마지막 전차가 천천히 지나갑니다.'],
  ['51-album-photo.png', '옥상 정원', '비가 그친 정원의 꽃 위로 하늘이 밝아집니다.'],
  ['52-album-photo.png', '새벽의 작은 배', '안개 속 나무 부두에 배 한 척이 묶여 있습니다.'],
  ['53-album-photo.png', '산길 전망대', '굽은 길 아래로 아침 안개와 먼 불빛이 보입니다.'],
  ['54-album-photo.png', '빈 농구장', '젖은 코트가 첫 장밋빛 하늘을 비춥니다.'],
  ['55-album-photo.png', '동틀 무렵 빵집', '작은 빵집의 불빛이 새벽 거리를 깨웁니다.'],
  ['56-album-photo.png', '햇살 든 온실', '유리와 꽃잎 사이로 아침 햇살이 흘러듭니다.'],
  ['57-album-photo.png', '아침의 항구', '잠잠한 항구에 배와 분홍빛 하늘이 나란히 섭니다.'],
  ['58-album-photo.png', '은빛 풀길', '바다 위 작은 길을 따라 햇살이 번집니다.'],
  ['59-album-photo.png', '절벽 위의 집', '해안 절벽의 작은 집 옆으로 해가 떠오릅니다.'],
  ['60-album-photo.png', '아침 승강장', '비가 그친 빈 승강장에 금빛 햇살이 닿습니다.'],
  ['61-album-photo.png', '별 아래 산장', '깊은 밤 산등성이의 작은 집에 불이 켜져 있습니다.'],
  ['62-album-photo.png', '젖은 돌계단', '보랏빛 가로등 아래 돌계단이 도시로 내려갑니다.'],
  ['63-album-photo.png', '창가의 카메라', '빗방울 맺힌 창 옆에 오래된 카메라가 놓였습니다.'],
  ['64-album-photo.png', '등불 골목', '문 닫은 골목의 등불이 젖은 길에 비칩니다.'],
  ['65-album-photo.png', '호숫가 보트하우스', '달빛 아래 작은 보트하우스가 물가에 잠겨 있습니다.'],
  ['66-album-photo.png', '밤의 도서관', '모두 떠난 열람실에 책상 등 하나만 빛납니다.'],
  ['67-album-photo.png', '바다 앞 정류장', '바람 부는 바닷가 정류장에 아무도 없습니다.'],
  ['68-album-photo.png', '꽃을 실은 자전거', '비 내린 거리의 자전거 바구니에 꽃이 가득합니다.'],
  ['69-album-photo.png', '긴 회랑', '기둥 사이로 저녁 하늘이 천천히 밝아집니다.'],
  ['70-album-photo.png', '계곡의 기차', '먼 산기슭을 따라 기차 창의 불빛이 흐릅니다.'],
  ['71-album-photo.png', '새벽 과수원', '비가 그친 나무 사이로 첫 햇살이 비칩니다.'],
  ['72-album-photo.png', '항구 창고의 문', '열린 창고 문 너머로 분홍빛 바다가 보입니다.'],
  ['73-album-photo.png', '접힌 파라솔', '한적한 해변에 접힌 파라솔들이 아침을 맞습니다.'],
  ['74-album-photo.png', '산속 물길', '옅은 안개 아래 작은 다리와 물줄기가 이어집니다.'],
  ['75-album-photo.png', '옥상 온실의 아침', '서리 낀 유리 온실에 해가 처음 닿습니다.'],
  ['76-album-photo.png', '열린 바다 창', '흰 커튼이 흔들리는 창가에 햇살이 머뭅니다.'],
  ['77-album-photo.png', '해안 산책길', '아침 안개 사이로 바다를 따라 난 길이 펼쳐집니다.'],
  ['78-album-photo.png', '돌아오는 배', '작은 어선이 따뜻한 햇빛을 가르며 항구로 옵니다.'],
  ['79-album-photo.png', '철길 옆 붓꽃', '금빛 아침을 받은 붓꽃이 조용한 철길 옆에 핍니다.'],
  ['80-album-photo.png', '비 갠 만', '구름 사이의 햇살이 잔잔한 만 전체에 퍼집니다.'],
  ['81-album-photo.png', '바닷가 야외극장', '별빛 아래 빈 스크린이 어두운 바다를 마주합니다.'],
  ['82-album-photo.png', '한밤의 산골역', '젖은 철길 옆 작은 역에 등불 하나가 켜져 있습니다.'],
  ['83-album-photo.png', '밤의 작업실', '그리다 만 그림과 창밖의 비가 조용히 마주합니다.'],
  ['84-album-photo.png', '달빛 분수', '꽃잎이 흩어진 안뜰의 분수 위로 달이 떠 있습니다.'],
  ['85-album-photo.png', '폭풍 전 부두', '먹구름 아래 긴 부두 끝에 불빛이 남아 있습니다.'],
  ['86-album-photo.png', '새벽 여객터미널', '안개 낀 항구를 향한 빈 의자들이 줄지어 있습니다.'],
  ['87-album-photo.png', '산마을 골목', '따뜻한 창들이 켜진 골목 뒤로 새벽이 밝아옵니다.'],
  ['88-album-photo.png', '깨어나는 옥상', '비 내린 옥상 너머 도시의 하늘이 연해집니다.'],
  ['89-album-photo.png', '모래 위의 작은 배', '희미한 달 아래 뒤집어 둔 배들이 아침을 기다립니다.'],
  ['90-album-photo.png', '유리 온실 카페', '빈 테이블과 식물 사이에 푸른 새벽빛이 들어옵니다.'],
  ['91-album-photo.png', '안개 낀 포도밭', '언덕의 길과 덩굴 사이로 분홍빛 해가 솟습니다.'],
  ['92-album-photo.png', '아침 시장 광장', '접힌 차양 아래 젖은 돌길이 새날을 맞습니다.'],
  ['93-album-photo.png', '숲 사이의 작은 만', '나무 계단 끝에 고요한 바다와 아침 해가 보입니다.'],
  ['94-album-photo.png', '빛이 든 온실', '고사리와 물방울 사이로 복숭아빛 햇살이 흐릅니다.'],
  ['95-album-photo.png', '꽃 핀 운하 다리', '꽃으로 덮인 작은 다리가 아침 물결에 비칩니다.'],
  ['96-album-photo.png', '바다 위 아침 식탁', '비어 있는 식탁 너머로 햇빛이 바다에 내려앉습니다.'],
  ['97-album-photo.png', '만을 떠나는 돛단배', '하얀 돛이 따뜻한 아침 안개를 가르며 멀어집니다.'],
  ['98-album-photo.png', '햇살의 작업실', '높은 창으로 들어온 빛이 빈 바닥에 긴 그림자를 놓습니다.'],
  ['99-album-photo.png', '꽃 언덕의 수평선', '들꽃과 은빛 풀이 밝은 바다를 향해 흔들립니다.'],
  ['100-album-photo.png', '마지막 빛', '구름이 열린 바다 위로 온전한 아침이 펼쳐집니다.'],
  ['101-album-photo.png', '바닷가 온실의 밤', '빗방울 맺힌 유리 안에서 작은 등불과 식물이 어두운 바다를 마주합니다.'],
  ['102-album-photo.png', '절벽의 정류장', '비가 그친 절벽 위 빈 정류장 아래로 저녁 바다가 펼쳐집니다.'],
  ['103-album-photo.png', '해안 관측소', '별이 가득한 밤, 언덕 위 관측소의 창 하나가 빛납니다.'],
  ['104-album-photo.png', '항구 뒷골목', '젖은 골목의 웅덩이에 산호빛 간판과 항구의 불빛이 비칩니다.'],
  ['105-album-photo.png', '카페의 오래된 피아노', '문 닫은 바닷가 카페 창 너머로 피아노가 밤을 지킵니다.'],
  ['106-album-photo.png', '안개 속 붉은 배', '가느다란 달 아래 붉은 배 한 척이 나무 부두에 묶여 있습니다.'],
  ['107-album-photo.png', '꽃잎이 남은 시장', '비어 있는 밤시장 바닥에 꽃잎과 빗물이 반짝입니다.'],
  ['108-album-photo.png', '옥상 영화관', '별이 흐려지는 하늘 아래 빈 의자들이 하얀 스크린을 바라봅니다.'],
  ['109-album-photo.png', '항구로 내려가는 계단', '잠든 마을의 돌계단 끝에서 새벽 안개가 바다에 닿습니다.'],
  ['110-album-photo.png', '운하 옆 자전거', '등불이 비치는 물가에 자전거 한 대가 조용히 서 있습니다.'],
  ['111-album-photo.png', '유리역의 새벽', '푸른 새벽의 빈 승강장에 대합실의 따뜻한 불빛이 남았습니다.'],
  ['112-album-photo.png', '섬의 작은 등대', '풀잎과 바다 안개 너머로 작은 등대가 동틀 녘을 맞습니다.'],
  ['113-album-photo.png', '바닷가 서점', '문을 연 작은 서점 안으로 연보랏빛 아침이 들어옵니다.'],
  ['114-album-photo.png', '햇살 닿은 온실', '이슬 맺힌 유리 온실과 정원길에 분홍빛 해가 비칩니다.'],
  ['115-album-photo.png', '꽃길을 따라', '해안 절벽의 길과 들꽃 사이로 아침 안개가 걷힙니다.'],
  ['116-album-photo.png', '비 갠 과수원', '빈 사다리와 나뭇가지 사이로 금빛 햇살이 스며듭니다.'],
  ['117-album-photo.png', '첫 배의 갑판', '고요한 바다를 향한 빈 의자와 흰 난간에 아침빛이 번집니다.'],
  ['118-album-photo.png', '바다를 그리는 방', '열린 창 앞의 미완성 캔버스에 긴 햇살과 그림자가 놓입니다.'],
  ['119-album-photo.png', '은빛 풀 언덕', '작은 들꽃과 은빛 풀이 빛나는 만을 향해 흔들립니다.'],
  ['120-album-photo.png', '새로운 수평선', '꽃 핀 절벽 너머 열린 구름 사이로 아침 바다가 펼쳐집니다.'],
];

export default function Home() {
  return <>
    <nav className="nav"><a className="brand" href="#top">AFTERGLOW</a><a href="#gallery">사진 보기</a></nav>
    <header id="top" className="hero">
      <Image className="heroImage" src="/images/01-moonlit-sea.png" alt="비 내리는 창 너머의 달빛 바다" fill priority sizes="100vw" />
      <div className="heroContent"><span className="eyebrow">GENERATED VISUAL ALBUM</span><h1>AFTERGLOW</h1><p>밤이 지나고 남은 빛.<br />생성한 120장의 이미지로 엮은 비주얼 앨범.</p><a className="button" href="#gallery">갤러리 보기</a></div>
      <span className="heroCredit">01 / {photos.length} &nbsp; 달빛 바다</span>
    </header>
    <section className="story" aria-labelledby="story-title">
      <div className="storyCopy">
        <span className="eyebrow">A JOURNEY IN ONE HUNDRED IMAGES</span>
        <h2 id="story-title">밤의 끝에서<br /><em>빛을 만나다.</em></h2>
        <p>비 내리는 창에서 시작해, 잠든 도시와 바다를 지나 첫 햇살에 닿습니다. 서로 다른 120장면이 여섯 번의 밤과 아침으로 이어집니다.</p>
        <div className="storyChapters"><span>밤</span><span>도시</span><span>새벽</span><span>빛</span></div>
      </div>
      <div className="storyVisual"><Image src="/images/16-album-photo.png" alt="차 뒷좌석의 꽃다발과 창밖의 저녁 도시" fill sizes="(max-width: 800px) 100vw, 50vw" /><span>밤이 남긴 장면들</span></div>
    </section>
    <main id="gallery" className="gallery"><div className="sectionIntro"><span className="eyebrow">THE VISUALS</span><h2>밤에서 아침으로</h2><p>고요한 바다와 도시의 불빛, 그리고 다시 찾아온 아침.</p></div>
      <Gallery photos={photos} />
    </main>
    <section className="ending" aria-label="비주얼 앨범의 마지막 장면">
      <Image src="/images/120-album-photo.png" alt="꽃 핀 절벽 너머 아침빛이 펼쳐진 바다" fill sizes="100vw" />
      <div><span className="eyebrow">{photos.length} / {photos.length}</span><h2>밤은 끝나고,<br />빛은 남는다.</h2><p>AFTERGLOW · 생성 이미지로 만든 비주얼 앨범</p></div>
    </section>
    <footer><span>AFTERGLOW</span><span>생성 이미지로 만든 비주얼 앨범</span></footer>
  </>;
}
