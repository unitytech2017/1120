import './style.css';

const profile = {
  name: '김다예',
  tagline: '섬세한 감각으로 디지털 감성을 그리는 프런트엔드 디자이너',
  description:
    '부드러운 색감과 미세한 인터랙션으로 사용자에게 온기를 전하는 화면을 만듭니다. 일상의 장면에서 영감을 받아 UI를 스토리처럼 구성하며, 코드를 통해 감각적인 경험을 현실로 옮깁니다.',
  ctaPrimary: '포트폴리오 보기',
  ctaSecondary: '콜라보 제안하기',
};

const highlightData = [
  { label: '키워드', value: 'Pastel Interaction Lover' },
  { label: '관심사', value: '마이크로 애니메이션 · 공간감 있는 타이포' },
  { label: '현재 프로젝트', value: '감정 기반 무드 보드 실험' },
  { label: '협업 스타일', value: '코드와 디자인 언어를 동시에 사용하는 브릿지' },
];

const colorChips = ['#ffe7ec', '#f2f1ff', '#d5f3ff', '#fdf5d5', '#e3ffe1', '#f7e6ff'];

const highlightHtml = highlightData
  .map(
    ({ label, value }) => `
      <article class="highlight-card" data-highlight>
        <p class="highlight-label">${label}</p>
        <p class="highlight-value">${value}</p>
      </article>
    `,
  )
  .join('');

const chipsHtml = colorChips
  .map(
    (color) => `
      <span class="chip" style="--chip-color: ${color}"></span>
    `,
  )
  .join('');

document.querySelector('#app').innerHTML = `
  <main class="intro-shell">
    <section class="hero">
      <p class="hero-badge">Hello pastel world ✷</p>
      <h1>${profile.name}</h1>
      <p class="hero-tagline">${profile.tagline}</p>
      <p class="hero-description">${profile.description}</p>
      <div class="hero-actions">
        <button class="btn primary">${profile.ctaPrimary}</button>
        <button class="btn ghost">${profile.ctaSecondary}</button>
      </div>
    </section>

    <section class="highlight-grid">
      ${highlightHtml}
    </section>

    <section class="mood-board">
      <div class="mood-card">
        <p class="mood-title">Mood Palette</p>
        <div class="chip-list">
          ${chipsHtml}
        </div>
        <p class="mood-note">포근한 컬러 블렌딩과 흐르는 그라데이션으로 감정선을 표현합니다.</p>
      </div>
      <div class="mood-card floating">
        <p class="mood-title">Design Notes</p>
        <ul>
          <li>가벼운 깊이를 주는 글로시 오브젝트</li>
          <li>사용자 흐름에 맞춘 이야기 구조</li>
          <li>스크롤링마다 작은 조명 변화를 주는 느낌</li>
        </ul>
      </div>
    </section>

    <section class="contact-card">
      <p class="contact-title">새로운 협업이 필요하신가요?</p>
      <p class="contact-copy">감성적인 웹 인터페이스, 제품 브랜딩 웹사이트, 프로토타이핑까지 함께 합니다.</p>
      <a class="contact-link" href="mailto:hello@daye.studio">hello@daye.studio</a>
    </section>
  </main>
`;

const cards = document.querySelectorAll('[data-highlight]');
let activeIndex = 0;

function rotateHighlights() {
  cards.forEach((card) => card.classList.remove('active'));
  cards[activeIndex].classList.add('active');
  activeIndex = (activeIndex + 1) % cards.length;
}

rotateHighlights();
setInterval(rotateHighlights, 2600);
