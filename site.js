/* Builds the page from content.js and runs the conveyor belt. */
{
  const $ = id => document.getElementById(id);
  const safe = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = PROJECTS.length;

  /* Robot crowd */
  $('crowd').innerHTML = PROJECTS.map(p => `<a href="#${p.id}">${robot(p.robot)}${safe(p.name)}</a>`).join('');
  $('crowd').style.setProperty('--cols', count <= 4 ? 2 : 3);

  /* Project pages */
  const photos = p => p.photos.length
    ? `<div class="photos">${p.photos.map(f => `<figure><img src="images/${safe(f.file)}" alt="${safe(f.alt)}" loading="lazy"><figcaption>${safe(f.text)}</figcaption></figure>`).join('')}</div>`
    : `<div class="portrait">${robot(p.robot)}</div>`;
  $('details').innerHTML = PROJECTS.map(p => `<article class="project" id="project-${p.id}" hidden>
    ${photos(p)}
    <div class="text">
      <div><h2>${safe(p.name)}</h2><p class="role">${safe(p.role)}</p></div>
      <p>${safe(p.intro)}</p>
      <div><h3>${p.done ? 'What I did' : 'What I do'}</h3>${p.mine.length > 1 ? `<ul>${p.mine.map(m => `<li>${safe(m)}</li>`).join('')}</ul>` : `<p>${safe(p.mine[0])}</p>`}</div>
      ${p.extra ? `<div class="extra"><h3>${safe(p.extra.title)}</h3><p>${safe(p.extra.text)}</p></div>` : ''}
      ${p.team ? `<div class="team"><h3>What the team does</h3><p>${safe(p.team)}${p.link ? ` <a href="${safe(p.link[1])}">${safe(p.link[0])}</a>` : ''}</p></div>` : ''}
      ${p.tech.length ? `<ul class="tech">${p.tech.map(t => `<li>${safe(t)}</li>`).join('')}</ul>` : ''}
    </div></article>`).join('');

  /* Conveyor belt. "shift" is how many robots the belt has moved, "goal" is where it is going.
     The robots stand further apart when there are few of them, so the belt is never half empty. */
  const belt = $('belt'), gap = () => Math.max(190, (belt.clientWidth + 190) / count);
  belt.insertAdjacentHTML('beforeend', PROJECTS.map(p => `<button type="button" aria-controls="project-${p.id}">${robot(p.robot)}<span>${safe(p.name)}</span></button>`).join(''));
  const riders = [...belt.querySelectorAll('button')];
  let now = 0, shift = 0, goal = 0, timers = [], last = 0;
  const offset = i => ((i - shift + count / 2) % count + count) % count - count / 2;
  const place = () => {
    riders.forEach((b, i) => { b.style.transform = `translateX(${belt.clientWidth / 2 + offset(i) * gap()}px)` });
    belt.style.setProperty('--move', -shift * gap() + 'px');
  };
  const choose = (i, keepUrl) => {
    now = (i + count) % count;
    timers.forEach(clearTimeout);
    belt.className = '';
    riders.forEach((b, k) => b.setAttribute('aria-pressed', k === now));
    PROJECTS.forEach((p, k) => { $('project-' + p.id).hidden = k !== now });
    goal = shift + offset(now);
    timers = [setTimeout(() => { belt.className = 'down' }, still ? 0 : 650), setTimeout(() => { belt.className = 'up' }, still ? 0 : 1200)];
    if (!keepUrl) history.replaceState(null, '', '#' + PROJECTS[now].id);
  };
  const move = time => {
    const part = still ? 1 : 1 - Math.exp(-Math.min(time - last, 400) / 150);
    last = time;
    if (Math.abs(goal - shift) > .001) { shift += (goal - shift) * part; place() }
    requestAnimationFrame(move);
  };
  riders.forEach((b, i) => { b.onclick = () => choose(i) });
  $('prev').onclick = () => choose(now - 1);
  $('next').onclick = () => choose(now + 1);

  /* A link such as #courier opens that project. */
  const open = scroll => {
    const i = PROJECTS.findIndex(p => '#' + p.id === location.hash);
    if (i < 0) return false;
    choose(i, true);
    if (scroll) $('projects').scrollIntoView();
    return true;
  };
  addEventListener('hashchange', () => open(true));
  $('crowd').querySelectorAll('a').forEach(a => a.addEventListener('click', () => { if (a.hash === location.hash) open(true) }));
  new ResizeObserver(place).observe(belt);
  if (!open(true)) choose(0, true);
  place();
  requestAnimationFrame(move);

  /* Skills */
  $('skills').innerHTML = SKILLS.map(s => `<div><dt>${safe(s.name)} <span>${safe(s.where)}</span></dt><dd class="level" role="img" aria-label="${+s.level} percent"><i style="width:${+s.level}%"></i></dd></div>`).join('');
}
