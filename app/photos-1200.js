import scenes from './photos-1200-data.json';

export const photos1200 = scenes.map(([, title, description], index) => [
  `${1101 + index}-album-photo.webp`,
  title,
  description,
]);
