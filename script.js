const $ = s => document.querySelector(s);
const nav = $('#nav'), menu = $('#menu');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.tagName === 'A') setMenu(false); };

// Skill category filter
const cards = [...document.querySelectorAll('#skillgrid .card')];
['All', ...cards.map(c => c.querySelector('h3').textContent)].forEach((name, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', !i);
  b.onclick = () => {
    cards.forEach(c => c.hidden = i > 0 && c.querySelector('h3').textContent !== name);
    document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  };
  $('.filters').append(b);
});

// Show "Download resume" only when assets/resume.pdf exists
fetch('assets/resume.pdf', { method: 'HEAD' }).then(r => {
  if (!r.ok) return;
  document.querySelectorAll('.resume').forEach(a => { a.href = 'assets/resume.pdf'; a.download = 'Sai-Kiran-Goud-Resume.pdf'; a.textContent = 'Download resume'; });
}).catch(() => {});

// Static site: the form opens the visitor's email app
$('#form').onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
  location.href = `mailto:saikirangoudgokani53@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from ' + d.get('name'))}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = 'Send the draft from your email app. If nothing opened, email me directly.';
};

// Underline the section in view
const links = [...nav.querySelectorAll('a')];
const spy = () => {
  let id = 'home';
  links.forEach(a => { const el = $(a.hash); if (el.getBoundingClientRect().top < 160) id = el.id; });
  links.forEach(a => a.classList.toggle('on', a.hash === '#' + id));
};
addEventListener('scroll', spy, { passive: true }); spy();
