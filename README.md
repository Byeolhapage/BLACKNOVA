# BLACK NOVA — CINDER FAN COMMUNITY

GitHub Pages에 올릴 수 있는 정적 사이트 초안입니다. 로고와 정이한 이미지 원본, 밴드 소개/연혁, 멤버 정보, 작품 링크, 곡 목록이 포함되어 있습니다.

## 이번 수정본
- 관리자 GitHub 계정명 설정: `Byeolhapage`
- MUSIC을 여러 곡을 표시하는 목록 구조로 변경
- 첫 곡 「퇴근길 (6시 01분)」 및 YouTube 링크 유지
- 정이한 Instagram `@n0cturne`은 클릭할 수 없는 텍스트로 표시
- 누구나 열 수 있던 브라우저 전용 멤버 편집 패널 제거
- 관리자 인증이 연결되기 전 영상 업로드 버튼 비활성화

## 공개 전에 반드시 필요한 설정
이 파일은 **관리자 인증과 서버 저장소가 아직 연결되지 않은 초안**입니다. `Byeolhapage`를 설정값에 넣었다고 관리자 권한이 자동으로 생기는 것은 아닙니다.

최종 요청 기능을 안전하게 사용하려면 다음 작업이 남아 있습니다.
1. Supabase 프로젝트 생성 및 Auth에서 GitHub 로그인 공급자 설정
2. `supabase/schema.sql`에 관리자 테이블과 RLS 권한 정책 추가/적용
3. GitHub OAuth로 관리자 계정 최초 로그인 후 Supabase Auth 사용자 UUID를 관리자 목록에 등록
4. 사이트 전체 문구/연혁/멤버/곡/영상 관리 UI를 관리자 인증 뒤에 연결
5. 대용량 영상은 선택한 저장소 요금제 한도 확인 후 resumable(TUS) 업로드 적용

일반 방문자의 게시글/댓글은 로그인 없이 작성하도록 설정할 수 있습니다. 공개 익명 작성에는 스팸 방지와 신고/관리 기능이 필요합니다.

## GitHub Pages 배포
1. GitHub에서 Public 저장소 생성
2. 이 폴더 안의 파일과 폴더를 저장소 최상위에 업로드
3. Settings → Pages → Deploy from a branch → `main` / `/(root)` → Save
4. 안내되는 Pages 주소로 접속

## 곡 추가
`data/site-data.js`의 `tracks` 배열에 곡 객체를 추가하면 MUSIC 목록에 순서대로 표시됩니다.

```js
{
  id: "new-track",
  title: "곡 제목",
  subtitle: "부제",
  youtube: "https://youtu.be/영상ID",
  description: "곡 소개",
  releaseDate: "2027.01.01",
  genre: "ALTERNATIVE ROCK"
}
```

## 보안 주의
- `config.js`에는 Supabase URL과 anon/public key만 입력합니다
- `service_role` 키, 개인 비밀번호, OAuth client secret은 브라우저 파일에 넣지 않습니다
- GitHub 사용자 이름 문자열을 프론트엔드에서 비교하는 것만으로 관리자 권한을 부여하면 안 됩니다
- 실제 관리자 권한은 Supabase Auth 사용자 UUID를 기준으로 RLS에서 확인해야 합니다
- GitHub Pages는 정적 호스팅이므로 게시글/댓글/사이트 데이터/영상은 별도 백엔드가 필요합니다

## 포함 파일
`index.html`, `styles.css`, `app.js`, `data/site-data.js`, `config.js`, `supabase/schema.sql`, `assets/`


## 로고 처리
- 제공된 로고 이미지를 사이트에 이미지 파일로 삽입하지 않았습니다
- 원본 로고의 글자 윤곽과 별 모양을 따라 벡터 SVG 경로로 재구성했습니다
- 사이트 헤더와 푸터는 `assets/black-nova-logo.svg`를 사용합니다
