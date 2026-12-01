import './globals.css';

export const metadata = {
  title: 'AFTERGLOW | Album Gallery',
  description: '생성 이미지 100장으로 엮은 밤에서 아침까지의 비주얼 앨범',
};

export default function RootLayout({ children }) {
  return <html lang="ko"><body>{children}</body></html>;
}
