'use strict';
const heroes = [
  {
    "id": "boyko",
    "name": "Бойко",
    "skill": "Ярость Бойко",
    "rarity": "Обычная",
    "art": "cards/boyko.jpg",
    "strength": 3,
    "effect": "получает +3 к силе, если после применения остальных способностей его сила ниже силы противника напротив."
  },
  {
    "id": "valpurga",
    "name": "Вальпурга",
    "skill": "Святая защита",
    "rarity": "Редкая",
    "art": "cards/valpurga.jpg",
    "strength": 4,
    "effect": "один раз за раунд, когда противник пытается снизить его силу, отменяет эффект и получает +1 к силе."
  },
  {
    "id": "veles",
    "name": "Велес",
    "skill": "Благо Велеса",
    "rarity": "Необычная",
    "art": "cards/veles.jpg",
    "strength": 4,
    "effect": "получает +2 к силе, если хотя бы один союзник потерял силу от способности противника в этом раунде."
  },
  {
    "id": "giper",
    "name": "Гипер",
    "skill": "Гипер-мотивация",
    "rarity": "Редкая",
    "art": "cards/giper.jpg",
    "strength": 3,
    "effect": "при вскрытии все остальные союзники получают +1 к силе."
  },
  {
    "id": "kolovrat",
    "name": "Евпатий Коловрат",
    "skill": "Сила братства",
    "rarity": "Легендарная",
    "art": "cards/kolovrat.jpg",
    "strength": 3,
    "effect": "получает +1 к силе за каждого другого союзника на поле. Максимум +2."
  },
  {
    "id": "igor",
    "name": "Игорь Рыбалкин",
    "skill": "Занятная история",
    "rarity": "Необычная",
    "art": "cards/igor.jpg",
    "strength": 3,
    "effect": "При вскрытии выберите один эффект дать одному союзнику +2 к силе (себя выбирать нельзя). снизить силу одного противника на 2."
  },
  {
    "id": "kazub",
    "name": "Казуб",
    "skill": "Рокеровка",
    "rarity": "Необычная",
    "art": "cards/kazub.jpg",
    "strength": 4,
    "effect": "при вскрытии может поменять местами любые две союзные (включая себя) или вражеские карты."
  },
  {
    "id": "krol",
    "name": "Леня Кроль",
    "skill": "Боевое братство",
    "rarity": "Обычная",
    "art": "cards/krol.jpg",
    "strength": 3,
    "effect": "получает +1 к силе за каждого соседнего союзника. Максимум +2."
  },
  {
    "id": "loki",
    "name": "Локи",
    "skill": "Хитрый ход",
    "rarity": "Обычная",
    "art": "cards/loki.jpg",
    "strength": 3,
    "effect": "получает +2 к силе, если находится на крайней позиции."
  },
  {
    "id": "lobach",
    "name": "Лобач",
    "skill": "Оберег из-за кулис",
    "rarity": "Редкая",
    "art": "cards/lobach.jpg",
    "strength": 4,
    "effect": "при вскрытии выбирает одного союзника. До конца раунда тот не может терять силу и не может быть перемещён способностями противника."
  },
  {
    "id": "nadezhda",
    "name": "Надежда",
    "skill": "Вера, надежда, любовь",
    "rarity": "Обычная",
    "art": "cards/nadezhda.jpg",
    "strength": 3,
    "effect": "при вскрытии выбирает одного соседнего союзника. До конца раунда тот не может терять силу от способностей противника и получает +1 к силе."
  },
  {
    "id": "rerih",
    "name": "Рерих",
    "skill": "Великий и могучий",
    "rarity": "Легендарная",
    "art": "cards/rerih.jpg",
    "strength": 3,
    "effect": "при вскрытии может поменяться местами с одним союзником. Если в результате перемещения оказывается в центре, получает +2 к силе."
  },
  {
    "id": "sanya",
    "name": "Саня Ф",
    "skill": "Ф — от слова…",
    "rarity": "Необычная",
    "art": "cards/sanya.jpg",
    "strength": 3,
    "effect": "При вскрытии выберите один эффект посмотрите одну еще не вскрытую карту оппонента. поменяйте местами две карты оппонента."
  },
  {
    "id": "hel",
    "name": "Хель",
    "skill": "Смерть не страшна",
    "rarity": "Обычная",
    "art": "cards/hel.jpg",
    "strength": 3,
    "effect": "получает +2 к силе, если базовая сила противника напротив составляет 4 или больше."
  },
  {
    "id": "yakush",
    "name": "Якуш",
    "skill": "Сласть для ушей",
    "rarity": "Обычная",
    "art": "cards/yakush.jpg",
    "strength": 3,
    "effect": "при вскрытии выбирает одного соседнего союзника. Тот получает +2 к силе."
  }
];
const $ = selector => document.querySelector(selector);
const rarities = ['Все', 'Легендарная', 'Редкая', 'Необычная', 'Обычная'];
heroes.sort((a, b) => rarities.indexOf(a.rarity) - rarities.indexOf(b.rarity));
let filter = 'Все';
function render() {
  $('#cards').innerHTML = heroes.filter(hero => filter === 'Все' || hero.rarity === filter).map(hero => `<article class="card">
    <button type="button" class="portrait-button" data-id="${hero.id}" aria-haspopup="dialog" aria-label="Увеличить карточку: ${hero.name}"><img class="portrait" loading="lazy" src="./assets/${hero.art}" alt="${hero.name}"></button>
    <div class="info"><span class="meta">${hero.rarity} · Сила ${hero.strength}</span><h3>${hero.name}</h3>
    <p><strong>${hero.skill}:</strong> ${hero.effect}</p></div></article>`).join('');

}
for (const rarity of rarities) {
  const button = document.createElement('button');
  button.textContent = rarity;
  button.setAttribute('aria-pressed', String(rarity === filter));
  button.onclick = () => {
    if (filter === rarity) return;
    filter = rarity;
    for (const item of $('.filters').children) item.setAttribute('aria-pressed', String(item === button));
    render();
  };
  $('.filters').append(button);
}
const viewer = $('#viewer');
const gallery = [
  ['gallery/art-01.jpg', 'Бойко'],
  ['gallery/art-02.jpg', 'Вальпурга'],
  ['gallery/art-03.jpg', 'Велес'],
  ['gallery/art-04.jpg', 'Гипер'],
  ['gallery/art-05.jpg', 'Евпатий Коловрат'],
  ['gallery/art-06.jpg', 'Игорь Рыбалкин'],
  ['gallery/art-07.jpg', 'Казуб'],
  ['gallery/art-08.jpg', 'Леня Кроль'],
  ['gallery/art-09.jpg', 'Локи'],
  ['gallery/art-10.jpg', 'Лобач'],
  ['gallery/art-11.jpg', 'Надежда'],
  ['gallery/art-12.jpg', 'Рерих'],
  ['gallery/art-13.jpg', 'Саня Ф'],
  ['gallery/art-14.jpg', 'Хель'],
  ['gallery/art-15.jpg', 'Якуш'],
  ['card-back-3.png', 'Рубашка карты']
];
for (const [file, caption] of gallery) {
  const button = document.createElement('button');
  button.innerHTML = `<img loading="lazy" src="./assets/${file}" alt="${caption}">`;
  button.onclick = () => {
    activeHero = null;
    $('#tools').hidden = true;
    showImage(file, caption);
    viewer.showModal();
  };
  $('#gallery').append(button);
}
$('#close').onclick = () => $('#viewer').close();
render();
let activeHero = null;
let artwork = false;
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const full = $('#full');
function showImage(file, name) {
  full.src = './assets/' + file;
  full.alt = name;
  $('#caption').textContent = name;
}
function displayHero() {
  const file = artwork ? gallery.find(([, name]) => name === activeHero.name)[0] : activeHero.art;
  showImage(file, activeHero.name);
  $('#art-mode').setAttribute('aria-pressed', String(artwork));
  $('#card-mode').setAttribute('aria-pressed', String(!artwork));
}
function setMode(next) {
  if (artwork === next) return;
  artwork = next;
  displayHero();
  if (motion.matches) full.animate([
    {clipPath: 'circle(33% at 50% 50%)', opacity: .65},
    {clipPath: 'circle(75% at 50% 50%)', opacity: 1}
  ], {duration: 360, easing: 'ease-out'});
}
$('#cards').addEventListener('click', event => {
  const button = event.target.closest('.portrait-button');
  if (!button) return;
  const from = button.getBoundingClientRect();
  activeHero = heroes.find(hero => hero.id === button.dataset.id);
  artwork = false;
  $('#tools').hidden = false;
  displayHero();
  viewer.showModal();
  if (motion.matches) {
    const to = $('#frame').getBoundingClientRect();
    const x = from.x + from.width/2 - to.x - to.width/2;
    const y = from.y + from.height/2 - to.y - to.height/2;
    full.animate([{transform: 'translate('+x+'px,'+y+'px) scale('+from.width/to.width+')'}, {transform:'none'}], {duration:300,easing:'ease-out'});
  }
});
function stepHero(direction) {
  const visible = heroes.filter(hero => filter === 'Все' || hero.rarity === filter);
  const index = visible.indexOf(activeHero);
  activeHero = visible[(index + direction + visible.length) % visible.length];
  displayHero();
}
$('#prev').onclick = () => stepHero(-1);
$('#next').onclick = () => stepHero(1);
$('#card-mode').onclick = () => setMode(false);
$('#art-mode').onclick = () => setMode(true);
viewer.addEventListener('click', event => {
  if (event.target === viewer || event.target === $('#frame')) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (!activeHero) return;
  if (event.key === 'ArrowLeft') stepHero(-1);
  if (event.key === 'ArrowRight') stepHero(1);
});
let touch;
viewer.addEventListener('touchstart', event => { touch = event.touches[0]; }, {passive:true});
viewer.addEventListener('touchend', event => {
  if (!activeHero || !touch) return;
  const dx = event.changedTouches[0].clientX - touch.clientX;
  const dy = event.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) stepHero(dx < 0 ? 1 : -1);
  touch = null;
});

const twilight = document.querySelector('.twilight');
const stage = twilight.querySelector('.twilight-stage');
const print = document.querySelector('.twilight-print');
const clamp = value => Math.max(0, Math.min(1, value));
let framePending = false;
function paintTwilight() {
  framePending = false;
  if (!motion.matches) {
    twilight.removeAttribute('style'); print.style.removeProperty('--shine');
    return;
  }
  const bounds = stage.getBoundingClientRect();
  const progress = clamp((innerHeight - bounds.top) / (innerHeight + bounds.height));
  const first = clamp((progress - .14) / .20);
  const second = clamp((progress - .20) / .20);
  twilight.style.setProperty('--drift', (progress - .5) * 36 + 'px');
  twilight.style.setProperty('--reveal', first);
  twilight.style.setProperty('--rise', (1-first)*24 + 'px');
  twilight.style.setProperty('--second', second);
  twilight.style.setProperty('--delay-rise', (1-second)*24 + 'px');
  const stamp = print.getBoundingClientRect();
  const light = clamp((innerHeight - stamp.top) / (innerHeight + stamp.height));
  print.style.setProperty('--shine', (light * 260 - 130) + '%');
}
function scheduleTwilight() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(paintTwilight);
}
window.addEventListener('scroll', scheduleTwilight, {passive:true});
window.addEventListener('resize', scheduleTwilight);
motion.addEventListener('change', scheduleTwilight);
paintTwilight();


// Flag centers in the desktop and mobile paintings, measured in source pixels.
const desktopLayout = matchMedia('(min-width:768px)');
const storyHeading = document.querySelector('.twilight-heading h2');
function alignLandscape() {
  const bounds = storyHeading.getBoundingClientRect();
  const center = window.scrollY + bounds.top + bounds.height / 2;
  const flag = desktopLayout.matches ? 6080 / 1920 : 1120 / 1080;
  const top = center - document.documentElement.clientWidth * flag;
  const ground = desktopLayout.matches ? 7200 / 1920 : 1630 / 1080;
  document.body.style.setProperty('--ground-top', Math.round(top + document.documentElement.clientWidth * ground) + 'px');
  document.body.style.setProperty('--landscape-top', Math.round(top) + 'px');
}
const landscapeObserver = new ResizeObserver(alignLandscape);
for (const section of document.querySelectorAll('main section, .twilight-ending')) landscapeObserver.observe(section);
window.addEventListener('resize', alignLandscape);
alignLandscape();
