/* portal 공통 Copyright 연동 : SLGFC 의 contacts.json 에 있는 copyright 문구를 portal 페이지 하단 우측에 표시합니다.
   - 문구 수정은 SLGFC 의 contacts_admin.html 「Copyright 문구」에서 한 번만 하며, 담당자 표시는 portal 에 연동하지 않습니다.
   - 문구 안의 {YEAR} 는 이 페이지의 <meta name="copyright-year" content="YYYY"> 값으로 바뀝니다.
     이 값은 페이지를 '재발행'(수정 후 GitHub 반영)할 때의 연도로 고정하며, 열어 보는 시점의 연도로 바뀌지 않습니다.
   - 사용법 : 표시할 자리에 data-copyright 속성을 넣고, 페이지 끝에 <script src="copyright.js"></script> 한 줄을 넣습니다.
   - 문구를 불러오지 못하면 기본 문구(아래 DEF)를 그대로 표시합니다. */
(function () {
  var SRC = 'https://yangji-madang.github.io/SLGFC/contacts.json';
  /* 저작권 안내문(copyright 바로 위) 연동 */
  if (!window.__slgNotice) { var cs = document.currentScript, nt = document.createElement('script'); nt.src = (cs ? cs.src.replace(/[^\/]*(\?.*)?$/, '') : '') + 'notice.js'; document.head.appendChild(nt); }
  var DEF = 'ⓒ{YEAR}. YOON HYUNCHUL,  ALL RIGHTS RESERVED.';
  function year() {
    var m = document.querySelector('meta[name="copyright-year"]'), v = m ? String(m.getAttribute('content') || '').trim() : '';
    return /^\d{4}$/.test(v) ? v : String(new Date().getFullYear());   /* 메타가 없으면 열어 본 연도 */
  }
  function put(t) {
    var s = String(t).replace(/\{YEAR\}/g, year());
    Array.prototype.forEach.call(document.querySelectorAll('[data-copyright]'), function (e) { e.textContent = s; });
  }
  function run() {
    put(DEF);                                           /* 불러오는 동안·실패 시 기본 문구 */
    try {
      fetch(SRC, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { var v = String((j && j.copyright) || '').replace(/\s+/g, ' ').trim(); if (v) put(v); })
        .catch(function () {});
    } catch (e) {}
  }
  window.addEventListener('beforeprint', function () { put(DEF); run(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
