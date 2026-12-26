# BLACK NOVA — CINDER FAN COMMUNITY

## 배포
1. 이 폴더 안의 파일을 GitHub Pages 저장소 루트에 업로드합니다.
2. GitHub Pages 배포가 완료되면 기존 사이트 주소에서 확인합니다.

## 현재 포함된 기능
- ABOUT / HISTORY / MEMBERS / MUSIC / VIDEO / COMMUNITY
- 공개 게시글 및 댓글 작성
- Supabase 연결 시 게시글과 댓글을 원격 저장
- Supabase 연결이 없으면 게시글과 댓글은 현재 브라우저에 임시 저장

## 제외한 기능
- 관리자 로그인 및 관리자 편집 기능
- 관리자 영상 업로드 기능

영상 아카이브에는 `assets/videos/` 폴더의 인트로 및 뮤직비디오 파일이 포함되어 있습니다.

## Supabase
`config.js`에는 공개용 Project URL과 Publishable key만 포함되어 있습니다. Secret 또는 service_role 키를 브라우저 코드에 넣지 마세요.
게시판을 사용하려면 `supabase/schema.sql`을 Supabase SQL Editor에서 실행하고, 기존 프로젝트에 이미 같은 테이블과 정책이 있다면 중복 실행하지 않아도 됩니다.
