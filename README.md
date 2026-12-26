# BLACK NOVA — CINDER FAN COMMUNITY

기존 BLACK NOVA 팬 커뮤니티 디자인과 자산을 유지하면서 Supabase 관리자 로그인 및 사이트 편집 기능을 연결한 배포본입니다.

## 배포

1. ZIP 압축을 풉니다.
2. 폴더 안의 파일과 `assets`, `data`, `supabase` 폴더를 기존 GitHub Pages 저장소 루트에 업로드해 기존 파일을 교체합니다.
3. GitHub Pages 배포가 끝나면 기존 주소에서 새로고침합니다.

## 관리자 로그인

- 사이트 우측 상단 `ADMIN`을 누르고 Supabase 관리자 계정의 비밀번호를 입력합니다.
- 이메일은 `config.js`에 지정되어 있어 화면에서 입력하지 않습니다.
- 관리자 인증은 Supabase Auth 세션, 지정 UID, `app_metadata.role=admin`을 함께 확인합니다.
- 관리자 모드에서 콘텐츠 JSON을 수정·저장할 수 있고, 게시글 삭제 및 영상 업로드·삭제가 가능합니다.
- 로그아웃하면 관리자 편집 기능과 영상 업로드 UI가 숨겨집니다.

## 현재 연결 정보

`config.js`에 Supabase Project URL, Publishable key, 관리자 이메일과 UID가 입력되어 있습니다. Publishable key는 브라우저에 노출되는 공개 키입니다. Secret/service_role 키는 사용하지 않습니다.

## Supabase 정책

이 프로젝트에서 기본 테이블과 관리자 역할을 이미 설정했다면, `supabase/admin-policies.sql`을 SQL Editor에서 한 번 실행해 `site_content` 공개 읽기/관리자 쓰기 및 영상 Storage 정책을 보강하세요. 특히 과거 설정에 `Anyone can upload BLACK NOVA videos` 정책이 남아 있으면 이 파일이 해당 정책을 제거합니다.

영상 버킷은 `black-nova-videos`이며 공개 재생, 관리자만 업로드/수정/삭제하도록 구성합니다. 현재 업로드 UI는 파일당 100MB 이하의 MP4, WebM, OGG, MOV를 허용합니다. Supabase 프로젝트의 Storage 용량/파일 제한에 따라 실제 업로드 가능량은 달라질 수 있습니다.

## 콘텐츠 편집

관리자 패널의 JSON 편집기에서 `history`, `members`, `tracks`, `notices` 배열을 수정할 수 있습니다. 기존 `data/site-data.js` 내용이 초기 기본값이며, 저장 후에는 Supabase `site_content`의 `key=main` 레코드가 사이트 전체에 적용됩니다. 이미지 교체는 `members` 항목의 `image` 및 `gallery` 경로를 업로드한 이미지 경로로 바꾸는 방식입니다.

## 주의

- GitHub Pages는 정적 호스팅이므로 서버 비밀키를 넣으면 안 됩니다.
- 관리자 권한의 최종 차단은 Supabase RLS 정책이 담당합니다. 프론트엔드 화면 숨김만으로 권한을 보호하지 않습니다.
- 게시글/댓글은 공개 작성이 가능하며, 공지사항은 관리자 콘텐츠 편집기에서 관리합니다.
- 파일당 100MB 초과 영상이나 대용량 이어올리기는 현재 UI에 포함되어 있지 않습니다.


## 로그인 오류 확인

로그인 실패 시 Supabase가 반환한 실제 오류 메시지를 표시합니다. `Invalid login credentials`이면 Supabase Auth의 관리자 계정 이메일/비밀번호를 확인하거나 재설정하세요. `Email not confirmed`이면 Supabase Authentication의 Users에서 해당 사용자의 이메일 확인 상태를 점검하세요.
