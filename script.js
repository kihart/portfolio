// Mobile menu
const btn = document.querySelector('.menu-btn'), links = document.getElementById('links');
btn.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

// Theme toggle
const themeBtn = document.querySelector('.theme-btn');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
const isDarkTheme = document.documentElement.dataset.theme === 'dark';
themeBtn.setAttribute('aria-label', `Switch to ${isDarkTheme ? 'light' : 'dark'} mode`);
themeBtn.title = `Switch to ${isDarkTheme ? 'light' : 'dark'} mode`;
themeBtn.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeBtn.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  themeBtn.title = `Switch to ${dark ? 'light' : 'dark'} mode`;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// Highlight active nav link
const navLinks = [...links.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// Skill bars fill once when scrolled into view
const fill = new IntersectionObserver((entries, o) => entries.forEach(en => {
  if (en.isIntersecting) { en.target.querySelectorAll('i').forEach(i => i.style.width = i.dataset.w + '%'); o.unobserve(en.target); }
}), { threshold: .3 });
const skills = document.querySelector('.skills'); if (skills) fill.observe(skills);

// Footer year
document.getElementById('yr').textContent = new Date().getFullYear();

// Contact form: validates, then opens the visitor's email app with the message filled in
const form = document.getElementById('form'), note = document.getElementById('formNote');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (d.company) return; // spam trap
  let ok = true;
  form.querySelectorAll('[required]').forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('bad', bad); if (bad) ok = false;
  });
  if (!ok) { note.textContent = 'Please fill in every field with a valid email address.'; return; }
  const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`;
  location.href = `mailto:keehart76@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = 'Thanks! Your email app should open with your message ready to send.';
  form.reset();
});
