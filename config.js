// Supabase 프로젝트 연결 정보
// Project Settings > API에서 Project URL과 anon/public key를 입력하세요
// service_role 키나 비밀번호는 절대 여기에 넣지 마세요
window.SUPABASE_CONFIG = {
  url: "",
  anonKey: "",
  videoBucket: "black-nova-videos",
  // 관리자 GitHub 계정명 — 실제 권한은 반드시 서버의 Auth + RLS로 확인해야 합니다
  githubAdminUsername: "Byeolhapage"
};
