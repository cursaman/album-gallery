import './globals.css';

export const metadata = {
  title: 'AFTERGLOW | Album Gallery',
  description: '밤에서 아침으로 이어지는 20장의 앨범 사진 갤러리',
};

export default function RootLayout({ children }) {
  return <html lang="ko"><body>{children}</body></html>;
}
