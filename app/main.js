// main.js — the router. Each hash route renders one page of the site into
// #view, marks its nav link, and names the document for the reader.
import { renderOverview, renderEconomy, renderPeople, renderRegions, renderData } from './views.js';

const ROUTES = {
  '/': { render: renderOverview, title: 'China in Figures — National Statistics of China' },
  '/economy': { render: renderEconomy, title: 'The economy — China in Figures' },
  '/people': { render: renderPeople, title: 'People & society — China in Figures' },
  '/regions': { render: renderRegions, title: 'Regions & provinces — China in Figures' },
  '/data': { render: renderData, title: 'Data explorer — China in Figures' },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function show() {
  const path = currentRoute();
  const route = ROUTES[path];
  document.title = route.title;
  document.querySelectorAll('.site-nav a').forEach((a) =>
    a.classList.toggle('is-on', a.dataset.route === path));
  route.render(document.querySelector('#view'));
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', show);
show();
