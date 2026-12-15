const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
const compact = matchMedia('(max-width: 800px)');
const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button')];
const people = [...document.querySelectorAll('.person')];
const currentTeam = document.querySelector('.people');
const alumni = document.querySelector('#alumni');
const results = document.querySelector('#results');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
function resizeMenu() {
  menu.hidden = !compact.matches;
  setMenu(false);
}
resizeMenu();
compact.addEventListener('change', resizeMenu);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

function showGroup(group) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === group));
  }
  currentTeam.hidden = group === 'alumni';
  alumni.hidden = group !== 'all' && group !== 'alumni';
  for (const person of people) {
    person.hidden = group !== 'all' && group !== person.dataset.group;
  }
  const shown = people.filter(p => !p.hidden);
  const former = shown.filter(p => p.dataset.group === 'alumni').length;
  const current = shown.length - former;
  results.textContent = [current && `${current} current team members`, former && `${former} alumni`]
    .filter(Boolean).join(' and ') + ' shown.';
}

function readGroup() {
  const hash = location.hash.slice(1);
  const target = buttons.find(button => button.dataset.filter === hash);
  if (target || hash === 'team' || !hash) showGroup(target ? hash : 'all');
  if (target) {
    // Keep the filters above the results when someone opens a saved section link.
    requestAnimationFrame(() => document.querySelector('#team').scrollIntoView({behavior: 'instant'}));
  }
}
filters.hidden = false;
readGroup();
window.addEventListener('hashchange', readGroup);
window.addEventListener('load', readGroup, {once: true});
for (const button of buttons) {
  button.addEventListener('click', () => {
    const group = button.dataset.filter;
    showGroup(group);
    history.replaceState(null, '', '#' + (group === 'all' ? 'team' : group));
  });
}

const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
function markSection() {
  const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom && location.hash !== '#research' ? sections.at(-1) :
    sections.filter(section => section.getBoundingClientRect().top <= innerHeight * 0.38).at(-1);
  const active = sectionLinks.find(link => link.hash === '#' + current?.id);
  const previous = nav.querySelector('[aria-current]');
  if (previous !== active) {
    previous?.removeAttribute('aria-current');
    active?.setAttribute('aria-current', 'location');
  }
}
markSection();
window.addEventListener('scroll', markSection, {passive: true});
window.addEventListener('resize', markSection);
window.addEventListener('hashchange', markSection);
