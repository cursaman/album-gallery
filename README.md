# AFTERGLOW album gallery

Next.js로 만든 반응형 비주얼 앨범 홈페이지입니다. 사진 100장은 모두 생성 이미지이며, `AFTERGLOW`는 이 이미지 시리즈를 위해 붙인 콘셉트 이름입니다. 실제 음반이나 아티스트 정보는 없습니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 배포 전에는 `npm run build`로 확인합니다.

`public/images`에 사진 100장이 들어 있습니다. GitHub 저장소를 Vercel에 연결하면 Next.js 프로젝트로 배포할 수 있습니다.

첫 화면에는 대표 사진 12장을 보여줍니다. `전체 100장 보기`로 나머지를 펼칠 수 있고, 사진을 누르면 크게 볼 수 있습니다. 큰 사진 보기에서는 좌우 화살표 키로 이동하고 Esc 키로 닫을 수 있습니다. 이미지는 `next/image`로 화면 크기에 맞게 전송됩니다.
