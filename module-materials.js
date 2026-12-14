/* 실제 설명·교사 시범 장에서 같은 그림, 원 발문 및 기존 유인물을 함께 연다. */
(() => {
  const area = document.getElementById('slides');
  const all = [...area.querySelectorAll('article.slide')];
  const query = new URLSearchParams(location.search);
  const id = location.pathname.split('/').pop().replace(/\.html$/, '');
  const moduleNumber = {'gate-switch':1,'circuit-trace':2,'condition-map':3}[id];
  if (!moduleNumber || !window.SlideActivity) return;
  const selected = query.get('source-slide');
  function headWeek(title) {
    return Number(title.match(/(\d+)\s*주/)?.[1]);
  }
  const targetIndex = all.findIndex(slide => slide.dataset.sourceSlide === selected);
  for (const [index,slide] of all.entries()) {
    const title = slide.querySelector('h3').textContent.trim();
    const week = headWeek(title);
    if (!week) continue;
    const key = slide.dataset.sourceSlide;
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('source-slide',key);
    url.hash = 'slides';
    const sources = [...slide.children].filter(x => !['H3','NAV','SCRIPT'].includes(x.tagName));
    const paragraphs = [...slide.querySelectorAll(':scope > p')].map(x => x.textContent.trim());
    const prompt = slide.querySelector('.prompt')?.textContent.replace(/^함께 생각하기\s*/, '').trim()
      || paragraphs.at(-1);
    if (!prompt) continue;
    const stamp = String(week).padStart(2,'0');
    const items = [
      {label:'기존 ' + week + '주 유인물',url:new URL('handout/w'+stamp+'.html',location.href).href},
      {label:'보충 유인물 · 모듈 ' + moduleNumber,url:new URL('handout/m'+moduleNumber+'-plus.html', location.href).href},
      {label:'다른 사례로 적용 · 짝 실습',url:new URL('handout/class-w'+stamp+'.html#practice',location.href).href}
    ];
    const demo = slide.classList.contains('wk');
    if (window.SlideActivity.mount({title,source:sources,questions:[prompt, demo?'원자료 또는 예제에서 대조한 행과 확인한 기호나 값을 적으세요.':'짝이 다시 확인할 수 있도록 이 장에서 사용한 신호, 입력 조합 또는 근거 문장을 적으세요.'],
      url:url.href,key:'digital-logic/'+key,current:index===targetIndex,items,anchor:slide,where:'beforeend'})) break;
  }
})();
