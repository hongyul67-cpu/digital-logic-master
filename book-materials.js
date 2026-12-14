/* 원래 교재 수업 장을 같은 개념 설명 및 응용 실습에 연결한다. */
const digitalAssessments = [
  [
    "광센서가 밝기를 계속 측정하고, 화면은 이를 어두움·중간·밝음 세 단계로 표시합니다. 단계 값을 정하는 과정은 무엇인가요?",
    [
      "표본화",
      "양자화",
      "부호화"
    ],
    1,
    "연속적인 밝기를 세 가지 정해진 크기로 나누므로 양자화입니다."
  ],
  [
    "두 상자 중 정확히 하나만 감지되면 표시등이 켜집니다. 두 상자가 모두 있을 때 꺼지는 게이트는 무엇인가요?",
    [
      "OR",
      "AND",
      "XOR"
    ],
    2,
    "XOR는 두 입력이 다를 때에만 1입니다."
  ],
  [
    "두 입력 카노 맵에서 입력 10과 11에서만 출력이 1입니다. 두 칸을 묶으면 어느 입력만 남을까요?",
    [
      "첫째 입력 A",
      "둘째 입력 B",
      "B의 반전"
    ],
    0,
    "두 칸에서 A는 1로 일정하고 B만 바뀝니다."
  ],
  [
    "반가산기에 1과 1을 넣었습니다. 합 S와 자리올림 C의 순서로 옳은 값은 무엇인가요?",
    [
      "1, 0",
      "0, 1",
      "1, 1"
    ],
    1,
    "1 더하기 1의 이진 표현은 10이므로 합은 0, 자리올림은 1입니다."
  ],
  [
    "네 온도계의 값 중 하나를 선택해 한 화면으로 보내려 합니다. 어떤 회로의 역할인가요?",
    [
      "디코더",
      "디멀티플렉서",
      "멀티플렉서"
    ],
    2,
    "입력 여러 개 중 하나를 골라 한 출력으로 보냅니다."
  ],
  [
    "상승 에지에서 저장하는 D 플립플롭의 입력이 그 순간 1입니다. 다음 에지 전 입력만 0으로 바뀌면 저장한 값은 얼마인가요?",
    [
      "1",
      "0",
      "매번 반전"
    ],
    0,
    "지정된 에지에서 읽은 1을 다음 에지까지 유지합니다."
  ],
  [
    "순환 시프트 레지스터에서 1000이 매 클록 오른쪽으로 한 칸씩 이동합니다. 두 클록 뒤의 값은 무엇인가요?",
    [
      "0100",
      "0010",
      "0001"
    ],
    1,
    "한 번 이동하면 0100, 한 번 더 이동하면 0010입니다."
  ]
];
function connectDigitalSlides(slides) {
  const units = [...new Set(slides.map(slide => slide.u))];
  const seen = new Set();
  slides.forEach((slide, index) => {
    const unit = units.indexOf(slide.u);
    slide.materialId = 'digital-book-' + (index + 1);
    const concept = new URL(location.pathname, location.href);
    concept.searchParams.set('concept', String(unit + 1));
    slide.materials = [{label:'같은 단원 개념 카드 · ' + slide.u, url:concept.href}];
    if ([1,2,3].includes(unit)) {
      const filename = ['gate-switch','condition-map','circuit-trace'][unit - 1];
      slide.materials.push({label:['응용 · 스위치 조합에서 출력 확인','응용 · 설비의 동작 조건을 식으로','응용 · 중간선과 출력 추적'][unit - 1],
        url:new URL(filename + '.html#experiment', location.href).href});
    }
    if (!seen.has(unit)) {
      seen.add(unit);
      const [q,o,a,e] = digitalAssessments[unit];
      slide.assessment = {q,o,a,e};
    }
  });
}

function printableDigitalFigure(slide) {
  const html = slFig(slide);
  if (!html.includes('<use')) return html;
  const box = document.createElement('template');
  box.innerHTML = html;
  for (const stamp of box.content.querySelectorAll('use[href^="#g-"]')) {
    const drawing = document.getElementById(stamp.getAttribute('href').slice(1));
    if (!drawing || drawing.localName !== 'g') continue;
    const copy = drawing.cloneNode(true);
    copy.removeAttribute('id');
    const group = document.createElementNS('http://www.w3.org/2000/svg','g');
    const x = stamp.getAttribute('x') || '0';
    const y = stamp.getAttribute('y') || '0';
    if (stamp.hasAttribute('transform')) group.setAttribute('transform',stamp.getAttribute('transform'));
    const shift = document.createElementNS('http://www.w3.org/2000/svg','g');
    shift.setAttribute('transform','translate(' + x + ' ' + y + ')');
    shift.append(copy);
    group.append(shift);
    stamp.replaceWith(group);
  }
  return box.innerHTML;
}
