'use strict';
/* 주차 시범 장과 주차 확인 연습을 수업 화면에 잇는다. logic-weeks.js 다음, 수업의 장 넘김 스크립트 앞에 둔다.
   - 기존 장(한 장 = 한 주) 머리글에 주 번호를 넣고(「1차시 · 1주 | …」), 바로 뒤에 그 주의 시범 장을 끼운다
     → 이동 띠의 ?w=N 이 기존 설명 장을 먼저 찾는다. 15주는 설명 장 하나를 앞에 더한다.
   - 슬라이드 아래에 지금 장의 주 유인물·연습·보충지·파일 과제 단추를 둔다.
   - #practice 에 주마다 두 문항. 한 번 고르면 바로 채점하고 다시 고를 수 없다. */
(() => {
  const W = window.logicWeeks;
  const MOD = {'gate-switch.html': [1, 1, 5], 'circuit-trace.html': [2, 6, 10], 'condition-map.html': [3, 11, 17]}[location.pathname.split('/').pop()];
  const box = document.getElementById('slides');
  if (!W || !MOD || !box) return;
  const [m, a, b] = MOD, pad = w => String(w).padStart(2, '0'), weeks = [];
  for (let w = a; w <= b; w++) weeks.push(w);

  const css = document.createElement('style');
  css.textContent = '.slide.wk figure{margin:.5rem auto}.slide.wk svg{max-width:100%;height:auto;display:block}'
    + '.slide.wk .hd-two{display:grid;gap:.7rem;align-items:center}.slide.wk .hd-cap{font-weight:700}.slide.wk .wk-ref,.slide.wk .wk-ex{background:#fff;border:1px solid var(--line);border-radius:.4rem;padding:.6rem;margin:.5rem 0}'
    + '.slide.wk td.hd-blank{min-width:2.2em}.slide.wk ol{margin:.3rem 0 .3rem 1.2rem}.slide.wk figcaption{font-size:.9em}'
    + '.wk-links{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.7rem}.wk-sheets a{white-space:nowrap}'
    + '#practice .wk-q{border-top:1px solid var(--line);padding-top:.6rem;margin-top:.6rem}#practice .wk-q.now{background:#f0f5f8;border-radius:.4rem;padding:.6rem}'
    + '#practice .row{display:flex;flex-wrap:wrap;gap:.4rem;margin:.3rem 0}#practice button.ok{background:#1d6b3a;color:#fff;border-color:#1d6b3a;opacity:1}#practice button.no{background:#a33;color:#fff;border-color:#a33;opacity:1}'
    + '@media (max-width:820px){.slide.wk .hd-two{grid-template-columns:1fr!important}.slide.wk figure{width:auto!important}.slide.wk .wk-ref,.slide.wk .wk-ex{overflow-x:auto}.slide.wk table:has(tr>:nth-child(8)) :is(td,th){padding:.3rem .1rem;font-size:.82rem;min-width:0}}'
    + '.wk-swipe{display:none}@media screen and (max-width:760px){.slide.wk .wk-swipe.on{display:block;margin:.2rem 0;font-size:.85rem;color:#4a5f68}'
    + '.slide.wk .wk-wide.wk-over{overflow-x:auto;padding-bottom:.3rem}.slide.wk .wk-wide.wk-over svg{width:var(--ww);max-width:none}}'
    + '@media print{#practice,.wk-links,.wk-sheets{display:none!important}}';
  css.textContent += `
    .wk-reference{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));align-items:center;gap:.6rem;margin:.6rem 0}
    .wk-reference figure{max-width:100%;margin:auto;text-align:center;min-width:0}
    .wk-reference svg{display:block;max-width:100%;height:auto;margin:auto}
    .wk-reference figcaption{font-size:.9rem;margin:.25rem auto}
    .wk-reference table{width:100%;border-collapse:collapse}
    .wk-reference td,.wk-reference th{text-align:center;border:1px solid #97acb6;padding:.3rem}
    @media screen and (max-width:760px){
      #practice button,.wk-links a{min-height:44px;max-width:100%;white-space:normal;overflow-wrap:anywhere}
      .wk-links a{display:inline-flex;align-items:center}
      .slide.wk .hd-two>*{min-width:0}
      .wk-reference figure{overflow-x:auto;width:100%!important}
      .wk-reference svg{width:var(--logical-width,100%);max-width:none}
      .wk-reference figcaption{text-align:left}
    }
  `;
  document.head.append(css);

  /* A4 폭으로 그린 그림은 폰 폭에 맞추면 글자가 6px 안팎이 된다 → 폰에서는 읽을 크기로 두고, 자리보다 넓으면 그림만 옆으로 밀어 본다 */
  const wideFigs = s => s.querySelectorAll('figure').forEach(f => {
    const g = f.querySelector('svg'), vb = g && g.viewBox.baseVal.width; if (!g || vb < 300) return;
    const w = Math.round(vb * .914); f.classList.add('wk-wide'); f.style.setProperty('--ww', w + 'px');
    const p = document.createElement('p'); p.className = 'wk-swipe'; p.textContent = '↔ 그림을 옆으로 밀어 끝까지 보세요.'; f.before(p);
    new ResizeObserver(() => { if (f.clientWidth) { const o = f.clientWidth < w - 1; f.classList.toggle('wk-over', o); p.classList.toggle('on', o); } }).observe(f);
  });
  const fileId=location.pathname.split('/').pop().replace(/\.html$/, '');
  const mk = (h, html, key) => {
    const s = document.createElement('article'); s.className = 'slide wk'; s.dataset.sourceSlide=key;
    s.innerHTML = '<h3></h3>' + html; s.querySelector('h3').textContent = h; wideFigs(s); return s;
  };
  const questions=["그림의 스위치 가와 나에서 A와 반전 출력 Y를 각각 어떻게 읽을까요?", "A가 1일 때 B만 0에서 1로 바꾸면 Y가 변하는 까닭은 무엇인가요?", "A만 비어 AB=10일 때 AND와 OR의 Y는 각각 얼마인가요?", "AB=11일 때 OR와 XOR의 출력이 다른 까닭은 무엇인가요?", "01을 넣어 1이 나왔습니다. 남은 두 후보를 구별하려면 어떤 조합을 넣을까요?", "G1의 출력과 G2의 입력으로 쓰이는 선은 어디인가요? 선에 이름을 붙여 보세요.", "P에 A=0, B=1을 넣으면 M과 Y는 각각 얼마인가요? 두 단계로 설명해 보세요.", "P의 AB=10에서 예상 MY가 10이었다면 실제 값과 처음 다른 칸은 어디인가요?", "P와 Q의 Y는 같고 M은 다른 입력을 하나 골라 두 회로의 MY를 말해 보세요.", "AB=00이면 정본과 정비 도면의 Y가 같습니다. 어느 선에서 차이를 찾을 수 있나요?"];
  // 원 유인물의 도면을 재사용해 설명 장과 PC·A4 활동지의 신호 이름을 맞춘다.
  function showDiagram(s,w) {
    if (s.querySelector('svg,table')) return;
    const block=document.createElement('div');block.className='wk-reference';
    if (w===12) {
      block.innerHTML='<figure style="width:19rem"><svg viewBox="0 0 300 104" role="img" aria-label="운전 요청 R과 상자 감지 D를 AND에 넣어 기본 출력 Y를 얻는 회로"><g stroke="#1e5364" fill="none" stroke-width="3"><path d="M48 30H111 M48 74H111 M197 52H252"/><path d="M111 12H157A40 40 0 0 1 157 92H111Z" fill="#e9f7f9"/></g><g font-size="17" text-anchor="middle" fill="#152f42"><text x="31" y="36">R</text><text x="31" y="80">D</text><text x="151" y="58">AND</text><text x="269" y="58">Y</text></g></svg><figcaption>기본 조건 · 정지 입력을 제외한 두 신호</figcaption></figure>';
    } else {
      const temp=document.createElement('template');
      temp.innerHTML=W.demo[w===16?13:w].html;
      const figs=temp.content.querySelectorAll('.wk-ref figure');
      const n=(w===9||w===10)?2:1;
      Array.from(figs).slice(0,n).forEach(f=>{
        const g=f.querySelector('svg');
        if(g){
          const width=Number(g.getAttribute('viewBox').split(/\s+/)[2]);
          f.style.width=width+'px';
          f.style.overflowX='auto';
          g.style.display='block';
          f.style.setProperty('--logical-width',Math.ceil(width*.91)+'px');
        }
        block.append(f);
      });
    }
    if(block.children.length) {
      if(w===3)block.querySelector('figcaption').textContent='A와 B는 각 자재함의 입력 이름입니다. 비었을 때 1입니다.';
      s.querySelector('h3').after(block);
    }
  }
  [...box.querySelectorAll('.slide')].forEach((s, i) => {
    const w = a + i; if (w > b) return;
    s.dataset.sourceSlide=fileId+'-lesson-'+w;
    const h = s.querySelector('h3');
    if (h) {   // 머리글을 「N주 · n차시 | 제목」으로 — 주 번호를 맨 앞에(작업표·이동 띠가 주로 찾는다)
      const t = h.textContent;
      if (/^\d+차시\s*·\s*\d+\s*주\s*\|/.test(t)) h.textContent = t.replace(/^(\d+차시)\s*·\s*(\d+\s*주)\s*\|/, '$2 · $1 |');
      else if (!/\d+\s*주/.test(t)) h.textContent = t.replace(/^(\d+차시)\s*·\s*/, w + '주 · $1 | ');
    }
    showDiagram(s,w);
    if(questions[w-1] && !s.querySelector('.prompt')) {
      const question=document.createElement('p');question.className='prompt';
      question.innerHTML='<b>같이 복습하자</b>　'+questions[w-1];s.append(question);
    }
    const ex = W.extra[w]; if (ex) s.before(mk(ex.h, ex.html,fileId+'-extra-'+w));
    const d = W.demo[w]; if (d) s.after(mk(d.h, d.html,fileId+'-demo-'+w));
  });

  const strip = document.createElement('nav'); strip.className = 'wk-links'; strip.setAttribute('aria-label', '이번 주 자료');
  box.append(strip);

  /* 주차 확인 연습 */
  const sec = document.createElement('section'); sec.id = 'practice';
  sec.innerHTML = '<h2>주차별 확인 연습</h2><p>주마다 두 문항입니다. 보기 하나를 고르면 풀이가 나옵니다. 같은 문제는 다시 채점하지 않습니다. 틀린 문항은 해설을 읽고 그 주 유인물로 돌아가세요.</p><div class="wk-list"></div>';
  const list = sec.querySelector('.wk-list'), groups = {};
  for (const w of weeks) {
    const g = document.createElement('div'); g.className = 'wk-q'; g.id = 'practice-w' + w; groups[w] = g;
    const h = document.createElement('h3'); h.textContent = w + '주 응용 · 확인 연습'; g.append(h);
    const go = document.createElement('p');
    go.innerHTML = `<a href="handout/w${pad(w)}.html">${w}주 유인물</a> · <a href="handout/m${m}-plus.html">보충지 ${m}</a>`; g.append(go);
    (W.practice[w] || []).forEach((p, i) => {
      const item = document.createElement('div');
      const q = document.createElement('p'); const qb = document.createElement('b'); qb.textContent = (i + 1) + '. ' + p.q; q.append(qb); item.append(q);
      const row = document.createElement('div'); row.className = 'row'; item.append(row);
      const out = document.createElement('p'); out.setAttribute('role', 'status');
      p.o.forEach((o, k) => {
        const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = o;
        btn.onclick = () => {
          row.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === p.k) x.classList.add('ok'); });
          if (k !== p.k) btn.classList.add('no');
          out.textContent = (k === p.k ? '맞았습니다. ' : '아쉬워요. 정답은 「' + p.o[p.k] + '」. ') + p.why;
        };
        row.append(btn);
      });
      item.append(out); g.append(item);
    });
    list.append(g);
  }
  (document.getElementById('worksheet') || document.getElementById('assignment')).before(sec);
  const nav = document.querySelector('header nav');
  if (nav) {
    const pr = document.createElement('a'); pr.href = '#practice'; pr.textContent = '주차 확인 연습'; nav.append(pr);
    const hw = document.createElement('p'); hw.className = 'wk-sheets';
    hw.innerHTML = '<b>주차 유인물(A4)</b> ' + weeks.map(w => `<a href="handout/w${pad(w)}.html">${w}주</a>`).join(' · ') + ` · <a href="handout/m${m}-plus.html">보충지 ${m}</a>`;
    nav.after(hw);
  }

  function setWeek(w) {
    strip.innerHTML = `<a href="handout/class-w${pad(w)}.html">이 주 짝 실습</a><a href="handout/w${pad(w)}.html">${w}주 유인물</a><a href="#practice-w${w}">${w}주 확인 연습</a><a href="handout/m${m}-plus.html">보충지 ${m}</a><a href="#assignment">파일 과제</a>`;
    for (const k in groups) groups[k].classList.toggle('now', +k === w);
  }
  function sync() {
    const v = [...box.querySelectorAll('.slide')].find(s => !s.hidden), h = v && v.querySelector('h3');
    const r = h && h.textContent.match(/(\d+)\s*주/);
    if (r) setWeek(Math.min(Math.max(+r[1], a), b));
  }
  const pos = document.getElementById('position');
  if (pos) new MutationObserver(sync).observe(pos, {childList: true, characterData: true, subtree: true});
  const qw = parseInt(new URLSearchParams(location.search).get('w'), 10);
  setWeek(qw >= a && qw <= b ? qw : a);
})();
