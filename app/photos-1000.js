import sceneData from './photos-1000-data.json';

const times = [
  ['비 내린 밤', '푸른 밤빛과 빗물 반사가 장면을 감쌉니다.'],
  ['맑은 아침', '맑은 아침 햇살이 장면을 밝힙니다.'],
  ['비 갠 노을', '비가 그친 뒤 보랏빛 저녁이 내려옵니다.'],
];

const views = [
  ['전경', '장소의 넓은 모습이 펼쳐집니다.'],
  ['길목', '앞쪽 길과 함께 장소가 보입니다.'],
  ['가까이', '가까운 질감과 작은 디테일이 보입니다.'],
];

export const photos1000 = [
  ...sceneData.first.flatMap(([, title, description], index) =>
    times.map(([time, light], variant) => [
      `${701 + index * 3 + variant}-album-photo.webp`,
      `${title} · ${time}`,
      `${description} ${light}`,
    ]),
  ),
  ...sceneData.areas.flatMap(([, title, description], index) =>
    views.flatMap(([view, framing], viewIndex) =>
      times.map(([time, light], variant) => [
        `${731 + index * 9 + viewIndex * 3 + variant}-album-photo.webp`,
        `${title} · ${view} · ${time}`,
        `${description} ${framing} ${light}`,
      ]),
    ),
  ),
];
