import scenes from './photos-1100-data.json';

export const photos1100 = scenes.map(([, title, description], index) => [
  `${1001 + index}-album-photo.webp`,
  title,
  description,
]);
