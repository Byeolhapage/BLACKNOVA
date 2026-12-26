(() => {
  const data = window.SITE_DATA;
  const cfg = window.SUPABASE_CONFIG || {};
  const hasSupabase = !!(cfg.url && cfg.anonKey && window.supabase);
  const db = hasSupabase ? window.supabase.createClient(cfg.url, cfg.anonKey) : null;
  const $ = (s) => document.querySelector(s);
  let activeBoard = "all", posts = [...data.notices], videos = [];
  const localKey = "black-nova-community-v1", localVideoKey = "black-nova-videos-v1";
  try { posts = [...data.notices, ...JSON.parse(localStorage.getItem(localKey) || "[]")]; } catch {}
  try { videos = JSON.parse(localStorage.getItem(localVideoKey) || "[]"); } catch {}

  const esc = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const toast = (msg) => { const el=$("#toast"); el.textContent=msg; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2400); };
  const dateText = (v) => v || new Date().toLocaleDateString("ko-KR");
  function renderHistory(){ $("#historyList").innerHTML=data.history.map(x=>`<article class="history-item"><div class="history-year">${esc(x.year)}</div><div><h3>${esc(x.title)} <small style="color:#8d7779;font-weight:400">${esc(x.date)}</small></h3><p>${esc(x.text)}</p></div></article>`).join(""); }
  function renderMembers(){ $("#memberGrid").innerHTML=data.members.map(m=>`<article class="member-card"><div class="member-photo"><img src="${esc(m.image)}" alt="${esc(m.name)} 프로필"><span class="member-label">${esc(m.role)}</span></div><div class="member-info"><span class="role">${esc(m.roman)}</span><h3>${esc(m.name)}</h3><div class="member-meta">${esc(m.age)}세 · ${esc(m.height)}<br>생일 ${esc(m.birthday)}</div><span class="member-social">INSTAGRAM ${esc(m.instagram||"-")}</span><div class="member-work-links">${(m.works||[]).map(w=>`<a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.name)}</a>`).join("")}</div><div class="member-more">${(m.gallery||[]).map((src,i)=>`<button data-gallery="${esc(src)}" data-name="${esc(m.name)} 사진 ${i+1}">PHOTO 0${i+1}</button>`).join("")}</div></div></article>`).join(""); }
  function renderPosts(){
    const q=$("#postSearch").value.trim().toLowerCase();
    const filtered=posts.filter(p=>(activeBoard==="all"||p.board===activeBoard)&&(`${p.title} ${p.body} ${p.nickname}`).toLowerCase().includes(q));
    $("#boardCount").textContent=`${filtered.length} POSTS`;
    $("#postList").innerHTML=filtered.length?filtered.slice().reverse().map(p=>`<div class="post-row" data-post="${esc(p.id)}"><span class="post-category">${p.board==="notice"?"NOTICE":p.board==="fan"?"FAN TALK":"FREE"}</span><div><div class="post-title">${esc(p.title)}</div><div class="post-meta">${esc(p.nickname)} · ${esc(dateText(p.date))}</div></div><span class="post-count">댓글 ${(p.comments||[]).length}</span></div>`).join(""):`<p class="setup-hint">아직 게시글이 없습니다. 첫 글을 남겨보세요.</p>`;
  }
  function persistLocal(){ try{localStorage.setItem(localKey,JSON.stringify(posts.filter(p=>p.board!=="notice")));}catch{} }
  async function loadRemote(){
    if(!db)return;
    const {data:rows,error}=await db.from("posts").select("id,board,nickname,title,body,created_at,comments(id,nickname,body,created_at)").order("created_at",{ascending:false});
    if(error){toast("게시판 연결 오류: Supabase 설정을 확인해 주세요.");return;}
    posts=[...data.notices,...(rows||[]).map(p=>({...p,date:p.created_at,comments:p.comments||[]}))];renderPosts();
    const {data:files}=await db.storage.from(cfg.videoBucket).list("",{limit:100,sortBy:{column:"created_at",order:"desc"}});
    if(files) videos=files.map(f=>({name:f.name,path:f.name,created_at:f.created_at,remote:true}));
    renderVideos();
  }
  function renderTracks(){
    const target = $("#trackList");
    if (!target) return;
    const tracks = data.tracks || [];
    target.innerHTML = tracks.map((t,i) => {
      const videoId = (t.youtube || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([^?&/]+)/)?.[1];
      return `<article class="track-entry"><div class="track-card"><div class="track-number">${String(i+1).padStart(2,"0")}</div><div class="track-info"><p class="eyebrow">${esc(t.genre || "BLACK NOVA TRACK")}</p><h3>${esc(t.title)} ${t.subtitle ? `<span>(${esc(t.subtitle)})</span>` : ""}</h3><p>${esc(t.description || "")}</p><small>${esc(t.releaseDate || "")}</small></div><div class="track-mark">♪</div></div>${videoId ? `<div class="youtube-player"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}" title="${esc(t.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : ""}</article>`;
    }).join("") || '<p class="setup-hint">등록된 곡이 없습니다</p>';
  }
  function renderVideos(){
    $("#videoGrid").innerHTML=videos.map((v,i)=>{
      const src=v.remote?db.storage.from(cfg.videoBucket).getPublicUrl(v.path).data.publicUrl:v.url;
      return `<article class="video-card"><video controls preload="metadata" src="${esc(src)}"></video><h4>${esc(v.title||v.name||"BLACK NOVA VIDEO")}</h4><p>${esc(v.date||"VIDEO ARCHIVE")}</p></article>`;
    }).join("");
  }
  function openPost(id){
    const p=posts.find(x=>String(x.id)===String(id)); if(!p)return;
    $("#postDetail").innerHTML=`<p class="eyebrow">${p.board==="notice"?"NOTICE":p.board==="fan"?"FAN TALK":"FREE BOARD"}</p><h2>${esc(p.title)}</h2><p class="post-meta">${esc(p.nickname)} · ${esc(dateText(p.date||p.created_at))}</p><div class="dialog-body">${esc(p.body)}</div><div class="comment-list"><h3>COMMENTS (${(p.comments||[]).length})</h3>${(p.comments||[]).map(c=>`<div class="comment"><b>${esc(c.nickname)}</b><small>${esc(dateText(c.created_at))}</small><div>${esc(c.body)}</div></div>`).join("")}</div><form class="comment-form" id="commentForm"><input id="commentNickname" required maxlength="20" placeholder="닉네임"><input id="commentBody" required maxlength="1000" placeholder="댓글을 입력하세요"><button>등록</button></form>`;
    $("#postDialog").showModal();
    $("#commentForm").onsubmit=async e=>{e.preventDefault();const nickname=$("#commentNickname").value.trim(),body=$("#commentBody").value.trim();if(!nickname||!body)return;
      if(db && p.board!=="notice"){const {error}=await db.from("comments").insert({post_id:p.id,nickname,body});if(error){toast("댓글 등록에 실패했습니다.");return;}await loadRemote();openPost(p.id);}
      else{p.comments=p.comments||[];p.comments.push({nickname,body,created_at:new Date().toISOString()});persistLocal();renderPosts();openPost(p.id);}
    };
  }
  $("#postForm").addEventListener("submit",async e=>{
    e.preventDefault();const nickname=$("#postNickname").value.trim(),title=$("#postTitle").value.trim(),body=$("#postBody").value.trim(),board=$("#postBoard").value;
    if(!nickname||!title||!body)return;
    if(db){const {error}=await db.from("posts").insert({board,nickname,title,body});if(error){toast("게시글 등록 실패. 입력 내용을 확인해 주세요.");return;}await loadRemote();}
    else{posts.push({id:"local-"+Date.now(),board,nickname,title,body,date:new Date().toLocaleDateString("ko-KR"),comments:[]});persistLocal();renderPosts();toast("미리보기 게시글이 저장됐어요.");}
    e.target.reset();
  });
  $("#boardTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-board]");if(!b)return;activeBoard=b.dataset.board;$("#boardTabs").querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));renderPosts();});
  $("#postSearch").addEventListener("input",renderPosts);
  $("#postList").addEventListener("click",e=>{const row=e.target.closest("[data-post]");if(row)openPost(row.dataset.post);});
  $("#dialogClose").onclick=()=>$("#postDialog").close();
  $("#memberGrid").addEventListener("click",e=>{const b=e.target.closest("[data-gallery]");if(!b)return;const w=window.open(b.dataset.gallery,"_blank");if(!w)toast("팝업이 차단됐습니다.");});
  $("#videoFile").addEventListener("change",()=>{toast("관리자 인증과 저장소 연결을 먼저 완료해야 합니다");$("#videoFile").value="";});
  $("#menuToggle").onclick=()=>$("#mainNav").classList.toggle("open");
  $("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#mainNav").classList.remove("open");});
  renderHistory();renderMembers();renderTracks();renderPosts();renderVideos();
  if(db)loadRemote();
  else $("#videoHint").textContent="미리보기 모드입니다. 여러 방문자에게 게시글·댓글·영상이 공유되도록 하려면 config.js와 Supabase를 연결하세요.";
})();