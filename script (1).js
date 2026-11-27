/* ===== РЕДАКТИРУЕМЫЕ ДАННЫЕ: замените заполнители реальной информацией ===== */
const CFG = {
  name: '[НАЗВАНИЕ БОЛЬНИЦЫ]',
  city: '[ГОРОД, СТРАНА]',
  address: '[полный адрес]',
  phone: '',            // например '+998901234567'
  email: '',            // например 'info@hospital.uz'
  hours: '[график работы]',
  emergency: '',        // номер экстренной помощи, если подтверждён
  round_the_clock: false // true — только если больница действительно работает круглосуточно
};

const DEPTS = [
  ['Кардиология','fa-heart-pulse',['ЭКГ','Консультация кардиолога']],
  ['Неврология','fa-brain',['Консультация невролога']],
  ['Хирургия','fa-user-doctor',['Консультация хирурга']],
  ['Терапия','fa-stethoscope',['Приём терапевта']],
  ['Педиатрия','fa-baby',['Приём педиатра']],
  ['Стоматология','fa-tooth',['Осмотр','Лечение']],
  ['Офтальмология','fa-eye',['Проверка зрения']],
  ['Лабораторная диагностика','fa-vial',['Анализы крови']],
  ['Рентгенология','fa-x-ray',['Рентген']],
  ['Реабилитация','fa-person-walking',['Восстановительное лечение']]
];

// ДЕМО-ДАННЫЕ: не реальные люди. Добавьте photo: 'img/doc1.jpg' для настоящих фото.
const DOCTORS = [
  {n:'Врач Демо 1',s:'Кардиолог',g:'Кардиологи',exp:'[стаж]',cat:'[категория]',bio:'[краткая информация]'},
  {n:'Врач Демо 2',s:'Хирург',g:'Хирурги',exp:'[стаж]',cat:'[категория]',bio:'[краткая информация]'},
  {n:'Врач Демо 3',s:'Невролог',g:'Неврологи',exp:'[стаж]',cat:'[категория]',bio:'[краткая информация]'},
  {n:'Врач Демо 4',s:'Терапевт',g:'Терапевты',exp:'[стаж]',cat:'[категория]',bio:'[краткая информация]'},
  {n:'Врач Демо 5',s:'Педиатр',g:'Педиатры',exp:'[стаж]',cat:'[категория]',bio:'[краткая информация]'}
];

// Фото галереи: src — путь к реальному файлу, например 'img/building.jpg'
const GALLERY = ['Главное здание','Главный вход','Регистратура','Коридоры','Палаты','Операционные','Медицинское оборудование','Кабинеты врачей','Медицинский персонал']
  .map(t=>({t,src:''}));

const SERVICES = [
  ['Консультация специалиста','fa-user-doctor','Приём и консультация врача','Консультации'],
  ['Лабораторные анализы','fa-vial','Общие и специальные анализы','Диагностика'],
  ['Рентген','fa-x-ray','Рентгенологическое исследование','Диагностика'],
  ['ЭКГ','fa-heart-pulse','Электрокардиография','Диагностика'],
  ['Реабилитация','fa-person-walking','Программы восстановления','Лечение'],
  ['Стоматологическая помощь','fa-tooth','Осмотр и лечение','Лечение']
].map(([t,i,d,c])=>({t,i,d,c,price:''}));

const NEWS = [
  ['Новое медицинское оборудование','fa-microscope'],
  ['Достижения врачей','fa-award'],
  ['Медицинские мероприятия','fa-calendar-check'],
  ['Обновление отделений','fa-hospital'],
  ['Профилактические мероприятия','fa-shield-heart'],
  ['Информация для пациентов','fa-circle-info']
];
/* ===== КОНЕЦ ДАННЫХ ===== */

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tel=()=>CFG.phone||'';

/* Конфиг в тексте */
$$('[data-cfg]').forEach(e=>{const v=CFG[e.dataset.cfg];if(v){e.textContent=v;e.classList.remove('ph')}});
document.title=CFG.name+' — официальный сайт';
$('#year').textContent=new Date().getFullYear();
if(CFG.round_the_clock){$('#h24').innerHTML='<i class="fa-solid fa-clock"></i> Круглосуточная помощь'}
const call=CFG.emergency||CFG.phone;
$('#sos').href=call?'tel:'+call:'#contacts';
$('#callBtn').href=CFG.phone?'tel:'+CFG.phone:'#contacts';
$('#mailBtn').href=CFG.email?'mailto:'+CFG.email:'#contacts';
const q=encodeURIComponent(CFG.address.startsWith('[')?CFG.city:CFG.address+', '+CFG.city);
$('#map').src='https://www.google.com/maps?q='+q+'&output=embed';
$('#routeBtn').href='https://www.google.com/maps/dir/?api=1&destination='+q;

/* Тема */
const root=document.documentElement;
function setTheme(t){root.dataset.theme=t;$('#themeBtn i').className='fa-solid '+(t==='dark'?'fa-sun':'fa-moon');try{localStorage.setItem('theme',t)}catch(e){}}
setTheme((()=>{try{return localStorage.getItem('theme')}catch(e){}})()||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#themeBtn').onclick=()=>setTheme(root.dataset.theme==='dark'?'light':'dark');

/* Меню */
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));

/* Модальное окно */
const modal=$('#modal');
function openModal(html){$('#mBody').innerHTML=html;modal.classList.add('open')}
function closeModal(){modal.classList.remove('open')}
$('#mClose').onclick=closeModal;
modal.onclick=e=>{if(e.target===modal)closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();$('#lightbox').classList.remove('open')}});
function bookBtn(dept,doc){return `<button class="btn green" data-book data-dept="${esc(dept||'')}" data-doc="${esc(doc||'')}">Записаться</button>`}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-book]');if(!b)return;
  e.stopPropagation();closeModal();
  const f=$('#form');if(b.dataset.dept)f.dept.value=b.dataset.dept;fillDocs();if(b.dataset.doc)f.doctor.value=b.dataset.doc;
  $('#booking').scrollIntoView({behavior:'smooth'});
},true);

/* Отделения */
$('#deptGrid').innerHTML=DEPTS.map(([n,i,s],k)=>`<article class="card rv"><div class="ico"><i class="fa-solid ${i}"></i></div><h3>${n}</h3>
<p class="ph">[описание отделения]</p><ul>${s.map(x=>`<li>${x}</li>`).join('')}</ul>
<button class="btn ghost" data-more="${k}">Подробнее</button></article>`).join('');
$('#deptGrid').onclick=e=>{const b=e.target.closest('[data-more]');if(!b)return;const [n,i,s]=DEPTS[b.dataset.more];
  openModal(`<h3><i class="fa-solid ${i}"></i> ${n}</h3><p class="ph">[подробное описание, заведующий, оборудование]</p><ul>${s.map(x=>`<li>${x}</li>`).join('')}</ul>${bookBtn(n)}`)};

/* Врачи */
const groups=['Все врачи','Хирурги','Кардиологи','Неврологи','Терапевты','Педиатры'];
let grp='Все врачи';
$('#docFilters').innerHTML=groups.map(g=>`<button class="chip${g===grp?' on':''}">${g}</button>`).join('');
function drawDocs(){
  const t=$('#docSearch').value.trim().toLowerCase();
  const l=DOCTORS.filter(d=>(grp==='Все врачи'||d.g===grp)&&d.n.toLowerCase().includes(t));
  $('#docGrid').innerHTML=l.length?l.map(d=>{const i=DOCTORS.indexOf(d);return `<article class="card doc" data-doc-i="${i}" tabindex="0">
  <div class="photo ph-img" data-label="${d.photo?'':'Фото врача'}">${d.photo?`<img src="${esc(d.photo)}" alt="${esc(d.n)}">`:'<i class="fa-solid fa-user-doctor"></i>'}</div>
  <div><h3>${esc(d.n)}</h3><div class="meta">${esc(d.s)}</div><p>Стаж: ${esc(d.exp)}<br>${esc(d.cat)}</p>${bookBtn(d.s,d.n)}</div></article>`}).join(''):'<p>Врачи не найдены.</p>'}
$('#docFilters').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;grp=b.textContent;$$('#docFilters .chip').forEach(c=>c.classList.toggle('on',c===b));drawDocs()};
$('#docSearch').oninput=drawDocs;
$('#docGrid').addEventListener('click',e=>{if(e.target.closest('[data-book]'))return;const c=e.target.closest('[data-doc-i]');if(!c)return;const d=DOCTORS[c.dataset.docI];
  openModal(`<h3>${esc(d.n)}</h3><p class="meta">${esc(d.s)}</p><p><b>Стаж:</b> ${esc(d.exp)}<br><b>Категория:</b> ${esc(d.cat)}</p><p>${esc(d.bio)}</p><p class="ph">Демонстрационные данные</p>${bookBtn(d.s,d.n)}`)});
$('#docGrid').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.docI)e.target.click()});

/* Галерея */
let gi=0;
$('#galGrid').innerHTML=GALLERY.map((g,i)=>`<button class="gal rv" data-g="${i}">${g.src?`<img src="${esc(g.src)}" alt="${esc(g.t)}">`:`<span><i class="fa-regular fa-image"></i>${g.t}<br><small>место для фото</small></span>`}</button>`).join('');
function showG(){const g=GALLERY[gi];$('#lView').innerHTML=g.src?`<img src="${esc(g.src)}" alt="${esc(g.t)}">`:`<span><i class="fa-regular fa-image" style="font-size:3rem"></i><br>${g.t}<br>место для фото</span>`}
$('#galGrid').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;gi=+b.dataset.g;showG();$('#lightbox').classList.add('open')};
$('#lPrev').onclick=()=>{gi=(gi-1+GALLERY.length)%GALLERY.length;showG()};
$('#lNext').onclick=()=>{gi=(gi+1)%GALLERY.length;showG()};
$('#lClose').onclick=()=>$('#lightbox').classList.remove('open');

/* Услуги */
const cats=['Все',...new Set(SERVICES.map(s=>s.c))];let cat='Все';
$('#svcFilters').innerHTML=cats.map(c=>`<button class="chip${c===cat?' on':''}">${c}</button>`).join('');
function drawSvc(){const t=$('#svcSearch').value.trim().toLowerCase();
  const l=SERVICES.filter(s=>(cat==='Все'||s.c===cat)&&(s.t+s.d).toLowerCase().includes(t));
  $('#svcGrid').innerHTML=l.length?l.map(s=>`<article class="card"><div class="ico"><i class="fa-solid ${s.i}"></i></div><h3>${s.t}</h3><p>${s.d}</p>
  <div class="price">${s.price||'Уточняйте стоимость в регистратуре'}</div>${bookBtn('',''+'')}</article>`).join(''):'<p>Услуги не найдены.</p>'}
$('#svcFilters').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;cat=b.textContent;$$('#svcFilters .chip').forEach(c=>c.classList.toggle('on',c===b));drawSvc()};
$('#svcSearch').oninput=drawSvc;

/* Новости */
$('#newsGrid').innerHTML=NEWS.map(([t,i],k)=>`<article class="card rv"><div class="ico"><i class="fa-solid ${i}"></i></div><h3>${t}</h3>
<p class="ph">[дата и краткий текст новости]</p><button class="btn ghost" data-n="${k}">Читать полностью</button></article>`).join('');
$('#newsGrid').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;
  openModal(`<h3>${NEWS[b.dataset.n][0]}</h3><p class="ph">[полный текст реальной новости больницы]</p>`)};

/* Форма записи */
const f=$('#form');
f.dept.innerHTML='<option value="">Выберите отделение</option>'+DEPTS.map(d=>`<option>${d[0]}</option>`).join('');
function fillDocs(){f.doctor.innerHTML='<option value="">Любой врач</option>'+DOCTORS.map(d=>`<option>${d.n}</option>`).join('')}
fillDocs();
f.time.innerHTML='<option value="">Выберите время</option>'+Array.from({length:19},(_,i)=>{const m=8*60+i*30;return `<option>${String(m/60|0).padStart(2,'0')}:${m%60?'30':'00'}</option>`}).join('');
f.date.min=new Date().toISOString().slice(0,10);
function err(el,msg){el.classList.toggle('bad',!!msg);el.parentElement.querySelector('small').textContent=msg||''; return !msg}
f.onsubmit=e=>{e.preventDefault();
  const digits=f.phone.value.replace(/\D/g,'');
  const ok=[
    err(f.name,f.name.value.trim().split(/\s+/).filter(Boolean).length<2?'Введите имя и фамилию':''),
    err(f.phone,digits.length<9||digits.length>15||!/^[+\d\s()-]+$/.test(f.phone.value)?'Введите корректный номер телефона':''),
    err(f.dept,f.dept.value?'':'Выберите отделение'),
    err(f.date,!f.date.value?'Выберите дату':f.date.value<f.date.min?'Дата не может быть в прошлом':''),
    err(f.time,f.time.value?'':'Выберите время')
  ].every(Boolean);
  if(!ok)return;
  openModal(`<div class="ok"><i class="fa-solid fa-circle-check"></i><h3>Заявка сформирована</h3>
  <p>${esc(f.name.value)}, ${esc(f.dept.value)}, ${f.date.value} в ${f.time.value}.</p>
  <p class="ph">Демо-режим: форма не подключена к системе больницы, запись не оформлена. Подключите отправку на сервер или свяжитесь с регистратурой.</p></div>`);
  f.reset();
};

/* Поиск по сайту */
$('#searchBtn').onclick=()=>{
  openModal(`<h3>Поиск по сайту</h3><input id="sq" placeholder="Например: кардиология" autofocus><div id="sr" style="margin-top:14px"></div>`);
  $('#sq').oninput=()=>{const t=$('#sq').value.trim().toLowerCase();
    const hits=t.length<2?[]:$$('main section').map(s=>({s,h:$('h2',s)?.textContent,m:s.textContent.toLowerCase().includes(t)})).filter(x=>x.m&&x.h);
    $('#sr').innerHTML=t.length<2?'':hits.length?hits.map(x=>`<p><a class="btn ghost" href="#${x.s.id}" data-close>${x.h}</a></p>`).join(''):'<p>Ничего не найдено.</p>'};
  $('#sr').onclick=e=>{if(e.target.closest('[data-close]'))closeModal()};
};

/* Прокрутка: появление, счётчики, кнопка «наверх» */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const cio=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;cio.unobserve(x.target);
  const to=+x.target.dataset.to;let n=0;const step=()=>{n+=Math.max(1,to/50|0);x.target.textContent=Math.min(n,to);if(n<to)requestAnimationFrame(step)};step()}));
$$('.count').forEach(e=>cio.observe(e));
addEventListener('scroll',()=>$('#top').classList.toggle('show',scrollY>500),{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
drawDocs();drawSvc();
