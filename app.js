'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(COURSE.storage+k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(COURSE.storage+k,JSON.stringify(v))}catch{toast('Trình duyệt chưa cho phép lưu dữ liệu.')}};
// Migrate the prior edition's saved reading position; completion IDs stay stable.
if(read('edition',1)<2){const old=read('last',null),m=typeof old==='string'&&old.match(/^#\/bai\/(\d+)$/);if(m){const l=LESSONS.find(l=>l.id===+m[1]);if(l)save('last',`#/bai/${l.ref}`)}save('edition',2);}
let completed=new Set((Array.isArray(read('completed',[]))?read('completed',[]):[]).filter(id=>LESSONS.some(l=>l.id===id))),font=Number(read('font',17))||17,flip=read('flip',true),opened=new Set([1]),query='',current='#/',toastTimer;
const pages=[{path:'#/',title:'Trang bìa'},...CHAPTERS.flatMap(c=>[{path:`#/phan/${c.id}`,title:`Phần ${c.id}. ${c.title}`},...c.lessons.map(l=>({path:`#/bai/${l.ref}`,title:`Bài ${l.ref}. ${l.title}`}))])];
const normalize=s=>s.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2200)}
function updateProgress(){$('#progress').textContent=`${completed.size}/${LESSONS.length} bài`;$('#bar').style.width=`${completed.size/LESSONS.length*100}%`;$('.progress').setAttribute('aria-label',`Đã hoàn thành ${completed.size} trên ${LESSONS.length} bài`)}
const hasLab = l => Boolean(l.lab?.length);
const labBadge = l => hasLab(l) ? '<small class="lab-tag">LAB</small>' : '';
const labCount = LESSONS.filter(hasLab).length;
const collapsedLabs = new Set();
const filterLab = document.createElement('button');
filterLab.className = 'filter-lab';
filterLab.setAttribute('aria-pressed','false');
filterLab.textContent = 'Chỉ hiện bài thực hành (' + labCount + ')';
filterLab.onclick = () => {
  filterLab.setAttribute('aria-pressed', String(filterLab.getAttribute('aria-pressed') !== 'true'));
  renderToc();
};
$('#toc').before(filterLab);
function renderToc(){const q=normalize(query);let hits=0;$('#toc').innerHTML=CHAPTERS.map(c=>{const whole=normalize(c.title+' '+c.en).includes(q);const labsOnly=filterLab.getAttribute("aria-pressed")==="true";const ls=c.lessons.filter(l=>!labsOnly||hasLab(l)).filter(l=>!q||whole||normalize(l.ref+' '+(l.slideNote?.command||'')+' '+l.title+' '+l.text+' '+l.code+' '+labSearch(l)+' '+l.points.join(' ')).includes(q));if(!ls.length)return '';hits+=ls.length;const open=q||(labsOnly?!collapsedLabs.has(c.id):opened.has(c.id));return `<section class="chapter"><button class="chapter-toggle" data-chapter="${c.id}" aria-expanded="${!!open}" aria-controls="links-${c.id}"><b>${c.id}</b><span><strong>${esc(c.title)}</strong><small>${c.lessons.length} bài · ${esc(c.en)}</small></span><span class="chevron">${open?'⌄':'›'}</span></button><div class="chapter-links" id="links-${c.id}" ${open?'':'hidden'}><a href="#/phan/${c.id}" class="${current===`#/phan/${c.id}`?'active':''}" ${current===`#/phan/${c.id}`?'aria-current="page"':''}><span>✦</span>Giới thiệu phần ${c.id}</a>${ls.map(l=>`<a href="#/bai/${l.ref}" class="${current===`#/bai/${l.ref}`?'active':''}" ${current===`#/bai/${l.ref}`?'aria-current="page"':''}><span>${completed.has(l.id)?'<strong class="completion-mark" aria-label="Đã hoàn thành">✓</strong> ':''}${l.ref}</span>${esc(l.title)}${labBadge(l)}</a>`).join('')}</div></section>`}).join('');if(q&&!hits)$('#toc').innerHTML='<p class="no-results">Không tìm thấy bài phù hợp. Thử “Linux”, “Docker” hoặc “Jenkins”.</p>'}
function nav(){const i=pages.findIndex(p=>p.path===current);const prev=pages[i-1],next=pages[i+1];$('#edgePrev').hidden=!prev;$('#edgeNext').hidden=!next;$('#edgePrev').style.display=prev?'':'none';$('#edgeNext').style.display=next?'':'none';if(prev)$('#edgePrev').href=prev.path;if(next)$('#edgeNext').href=next.path;return `<div class="page-nav">${prev?`<a href="${prev.path}">← TRANG TRƯỚC<strong>${esc(prev.title)}</strong></a>`:'<span></span>'}<span>— ${i+1} / ${pages.length} —</span>${next?`<a href="${next.path}">TRANG SAU →<strong>${esc(next.title)}</strong></a>`:'<span></span>'}</div>`}
function lessonList(c){return `<div class="lesson-list">${c.lessons.map(l=>`<a href="#/bai/${l.ref}"><b>${completed.has(l.id)?'<strong class="completion-mark" aria-label="Đã hoàn thành">✓</strong> ':''}${l.ref}</b>${esc(l.title)}${labBadge(l)}<span style="margin-left:auto;color:var(--muted)">›</span></a>`).join('')}</div>`}
function cover(){const resume=read('last',null),canResume=resume&&pages.some(p=>p.path===resume)&&resume!=='#/';return `<div class="intro cover"><div class="eyebrow">SỔ TAY TIẾNG VIỆT · HỌC QUA THỰC HÀNH</div><div class="emblem" aria-hidden="true">∞</div><h1 class="cover-title">${COURSE.title}</h1><p class="subtitle">${esc(COURSE.subtitle)}</p><div class="stars">✦ ✦ ✦</div><p class="lead">${COURSE.lead}</p><div class="cover-tags"><span>${CHAPTERS.length} phần</span><span>${LESSONS.length} bài ghi chú</span><span>${labCount} bài thực hành</span></div><a class="primary" href="${canResume?resume:'#/phan/1'}">${canResume?'Tiếp tục đọc':'Mở trang đầu tiên'} →</a><p class="sources">Học kèm <a href="${COURSE.source}" target="_blank" rel="noopener">${esc(COURSE.sourceName)}</a>.<br>${esc(COURSE.attribution)}</p></div><div class="roadmap" aria-label="Lộ trình học"><span>Linux</span><i>→</i><span>Git</span><i>→</i><span>CI/CD</span><i>→</i><span>Docker</span><i>→</i><span>Jenkins</span><i>→</i><span>Monitoring</span></div><h2>Mục lục sổ tay</h2><div class="lesson-list">${CHAPTERS.map(c=>`<a href="#/phan/${c.id}"><b>${String(c.id).padStart(2,'0')}</b><span>${esc(c.title)}<small style="display:block;color:var(--muted);font-size:11px">${c.lessons.length} bài · ${esc(c.en)}</small></span><span style="margin-left:auto">›</span></a>`).join('')}</div>`}
function chapter(c){return `<div class="intro"><div class="eyebrow">PHẦN</div><div class="number">${String(c.id).padStart(2,'0')}</div><h1>${esc(c.title)}</h1><p class="subtitle">${esc(c.en)}</p><div class="emblem" aria-hidden="true">∞</div><div class="stars">✦ ✦ ✦</div><p class="lead">${esc(c.intro)}</p><p class="meta">${c.lessons.length} bài · khoảng ${c.lessons.length*4} phút đọc</p></div>${lessonList(c)}<div class="summary body"><h3>SAU PHẦN NÀY, BẠN CÓ THỂ</h3><ul>${c.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>`}
function labSearch(l) {
  return (l.lab || []).flatMap(step => [
    l.labTitle, step.title, step.trouble, ...(step.configs || []).map(c => c.title + ' ' + c.code),
    ...step.blocks.flatMap(b => [b.label, b.note, ...b.lines.map(row => row.command)])
  ]).join(' ');
}

function labKey(id) {
  return 'labSteps.' + id;
}

function labTime(seconds) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
}

function labSyntax(command) {
  return command.split(/(\s+)/).map((token, i) => {
    const value = esc(token);
    if (i === 0) return `<b>${value}</b>`;
    if (token.startsWith('-')) return `<span class="lab-option">${value}</span>`;
    if (token.includes('/')) return `<span class="lab-path">${value}</span>`;
    return value;
  }).join('');
}

function videoLab(l) {
  if (!l.lab?.length) return '';
  const saved = read(labKey(l.id), []);
  const checked = l.lab.map((_, i) => Array.isArray(saved) && saved.includes(i));
  const count = checked.filter(Boolean).length;
  const start = checked.indexOf(false);
  const rows = l.lab.flatMap(step => step.blocks.flatMap(block => block.lines));
  const reviewCount = rows.filter(r => r.review).length;
  const terminalCount = rows.filter(r => !r.source || r.source === 'terminal').length;
  const metrics = [terminalCount && terminalCount+' lượt lệnh', rows.length-terminalCount && (rows.length-terminalCount)+' dòng tham khảo'].filter(Boolean).join(' · ') || 'Thao tác giao diện';

  function timestamp(seconds) {
    const time = labTime(seconds);
    return `<a href="${esc(l.videoUrl)}&amp;t=${Number(seconds)}s" target="_blank" rel="noopener" aria-label="Xem video tại ${time}">${time} ↗</a>`;
  }
  function row({seconds, command, review, copy, explain, warning, source='terminal'}) {
    const badge = {editor:'Trình soạn thảo', ci_trace:'Log CI', slide:'Slide'}[source];
    const canCopy = source === 'terminal' && copy === true && !review && !warning && !/[\r\n]/.test(command);
    return `<div class="lab-entry" data-source="${esc(source)}">
      ${badge ? `<small class="lab-source">${badge} · Chỉ tham khảo</small>` : ''}
      <div class="lab-line">
        ${timestamp(seconds)}
        <code>${labSyntax(command)}</code>
        ${review ? '<small>Cần đối chiếu</small>' : canCopy ? '<button data-line>Sao chép</button>' : ''}
      </div>
      ${explain ? `<p class="lab-explain">${esc(explain)}</p>` : ''}
      ${warning ? `<p class="lab-warning"><strong>Lưu ý</strong> · ${esc(warning)}</p>` : ''}
    </div>`;
  }
  function config({title, code, note, seconds}) {
    return `<div class="lab-config">
      <div><strong>${esc(title)}</strong>${timestamp(seconds)}</div>
      ${note ? `<p>${esc(note)}</p>` : ''}
      <pre><code>${esc(code)}</code></pre>
    </div>`;
  }
  function block({label, note, lines, at}, after) {
    const host = /powershell|windows/i.test(label) ? 'local' : /\broot\b/i.test(label) ? 'root' : 'remote';
    return `<div class="lab-block">
      <strong class="lab-host ${host}"><span aria-hidden="true">›_</span>${esc(label)}</strong>${Number.isFinite(at) ? `<span class="lab-at">${timestamp(at)}</span>` : ''}
      <p>${esc(note)}</p>
      ${lines.map(line => row(line) + (after.get(line) || '')).join('')}
    </div>`;
  }
  const steps = l.lab.map((step, i) => {
    const lines = step.blocks.flatMap(b => b.lines);
    // Place each excerpt after the last command at or before its video timestamp.
    const after = new Map();
    for (const item of [...(step.configs || [])].sort((a, b) => a.seconds - b.seconds)) {
      const anchor = lines.findLast(line => line.seconds <= item.seconds);
      after.set(anchor, (after.get(anchor) || '') + config(item));
    }
    return `<details class="lab-step ${checked[i] ? 'is-done' : ''}" ${i === Math.max(start, 0) ? 'open' : ''}>
      <summary>
        <b>${String(i + 1).padStart(2, '0')}</b>
        <span>${esc(step.title)}</span>
        <small>${lines.length ? labTime(lines[0].seconds) + ' · ' + lines.length + ' dòng' : labTime(step.blocks[0].at)}</small>
      </summary>
      ${after.get(undefined) || ''}
      ${step.blocks.map(b => block(b, after)).join('')}
      <div class="lab-check"><strong>Tự kiểm tra</strong>${esc(step.check)}</div>
      ${step.trouble ? `<details class="lab-trouble"><summary>Nếu chưa đạt kết quả</summary><p>${esc(step.trouble)}</p></details>` : ''}
      <div class="lab-actions">
        <label><input type="checkbox" data-lab-check="${i}" ${checked[i] ? 'checked' : ''}> Hoàn thành bước ${i + 1}</label>
        <button data-lab-next ${count === l.lab.length ? 'hidden' : ''}>Bước chưa xong tiếp theo →</button>
      </div>
    </details>`;
  });
  return `<section class="video-lab" data-lab="${l.id}" aria-label="Lab theo video">
    <div class="lab-overview">
      <div class="eyebrow">Lab theo video · ${metrics}</div>
      <h2>${esc(l.labTitle)}</h2>
      <p>${esc(l.labIntro)}</p>
      <div class="lab-progress">
        <span aria-live="polite" data-lab-count>${count}/${steps.length} bước</span>
        <div class="lab-map">${l.lab.map((s,i) => `<button data-lab-go="${i}" title="${esc(s.title)}" aria-label="Bước ${i+1}. ${esc(s.title)}" aria-pressed="${checked[i]}">${checked[i] ? '✓' : i+1}</button>`).join('')}</div>
        <button data-lab-go="${start}" class="lab-resume" ${start < 0 ? 'hidden' : ''}>${count ? 'Tiếp tục' : 'Bắt đầu'} →</button>
      </div>
    </div>
    <p class="lab-key">Chọn mốc thời gian để xem thao tác trong video.${reviewCount ? ` ${reviewCount} dòng OCR cần đối chiếu vì có thể sai ký tự. Kiểm tra trong video trước khi dùng.` : ''}</p>
    ${steps.join('')}
    ${l.labRecap ? `<div class="lab-recap">
      <strong>Ôn lại sau lab</strong>
      <p>${esc(l.labRecap.question)}</p>
      <details><summary>Xem gợi ý trả lời</summary><p>${esc(l.labRecap.answer)}</p></details>
    </div>` : ''}
  </section>`;
}

$('#page').addEventListener('change', e => {
  if (!e.target.matches('[data-lab-check]')) return;
  const lab = e.target.closest('[data-lab]');
  const checks = [...lab.querySelectorAll('[data-lab-check]')];
  const done = checks.flatMap((c, i) => c.checked ? [i] : []);
  save(labKey(lab.dataset.lab), done);
  const next = checks.findIndex(c => !c.checked);
  lab.querySelector('[data-lab-count]').textContent = `${done.length}/${checks.length} bước`;
  const resume = lab.querySelector('.lab-resume');
  resume.hidden = next < 0;
  resume.dataset.labGo = next;
  resume.textContent = done.length ? 'Tiếp tục →' : 'Bắt đầu →';
  lab.querySelectorAll('[data-lab-next]').forEach(b => b.hidden = next < 0);
  const mapButton = lab.querySelector(`.lab-map [data-lab-go="${e.target.dataset.labCheck}"]`);
  mapButton.setAttribute('aria-pressed', String(e.target.checked));
  mapButton.textContent = e.target.checked ? '✓' : Number(e.target.dataset.labCheck) + 1;
  e.target.closest('.lab-step').classList.toggle('is-done', e.target.checked);
});

$('#page').addEventListener('click', e => {
  const button = e.target.closest('[data-lab-go], [data-lab-next]');
  if (!button) return;
  const lab = button.closest('[data-lab]');
  const steps = [...lab.querySelectorAll('.lab-step')];
  let target = steps[Number(button.dataset.labGo)];
  if (button.hasAttribute('data-lab-next')) {
    const split = steps.indexOf(button.closest('.lab-step')) + 1;
    target = [...steps.slice(split), ...steps.slice(0, split)].find(step => !step.classList.contains('is-done'));
  }
  if (!target) return;
  target.open = true;
  target.querySelector('summary').focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
});

$('#page').addEventListener('click', async e => {
  const button = e.target.closest('[data-line]');
  if (!button) return;
  const code = button.parentElement.querySelector('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    toast('Đã sao chép một lệnh');
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(code);
    toast('Đã chọn lệnh. Dùng ⌘C hoặc Ctrl+C để sao chép.');
  }
});
function lesson(l){return `<div class="eyebrow">PHẦN ${l.chapter} <span style="padding:0 12px;color:var(--muted)">/</span> BÀI ${esc(l.ref)}</div><h1>${esc(l.title)}</h1><p class="subtitle">${esc(CHAPTERS[l.chapter-1].en)} · Video ~${esc(l.duration)} · #${l.id} trong playlist</p>${videoLab(l)}${l.slideNote ? `<div class="practice"><strong>Ví dụ trên slide · <a href="${esc(l.videoUrl)}&amp;t=${l.slideNote.seconds}s" target="_blank" rel="noopener">${labTime(l.slideNote.seconds)} ↗</a></strong><p><code>${esc(l.slideNote.command)}</code> · Cần đối chiếu OCR</p><p>${esc(l.slideNote.note)}</p></div>` : ''}<section class="video-source"><div><span class="eyebrow">BÀI GIẢNG GỐC · DEVOPSEDU VN</span><p>Ghi chú đối chiếu phụ đề ${l.captionLanguage==='vi'?'tiếng Việt':'tiếng Anh/phiên bản tự động'}. Xem mốc thời gian để đối chiếu thao tác.</p></div><a class="source-button" href="${l.videoUrl}" target="_blank" rel="noopener">Mở YouTube ↗</a><button class="source-button" data-watch="${l.id}">Xem video trong trang ▷</button></section><div id="video-${l.id}"></div><div class="body"><h2>Nội dung bài giảng</h2><p>${esc(l.text)}</p><h2>Mốc xem lại theo video</h2><ol class="timeline">${l.timeline.map(m=>`<li><a href="${l.videoUrl}&t=${m.seconds}s" target="_blank" rel="noopener">${esc(m.time)} ↗</a><span>${esc(m.text)}</span></li>`).join('')}</ol></div><details class="practice"><summary>Thực hành bổ sung · tự biên soạn</summary><p class="practice-note">Phần dưới giúp luyện lại chủ đề. Đây là ví dụ và câu hỏi bổ sung, không phải bản chép lệnh hay bài kiểm tra của tác giả. Với lệnh chỉ hiện trên màn hình, hãy đối chiếu video gốc trước khi chạy.</p><div class="body"><h2>Ví dụ để luyện tập</h2><div class="code"><div class="code-label">VÍ DỤ BỔ SUNG · MÔI TRƯỜNG LAB</div><button class="copy" data-copy="${l.id}">Sao chép</button><pre>${esc(l.code)}</pre></div><div class="callout"><b>✦ BÀI TẬP BỔ SUNG</b>${esc(l.exercise)}</div><h2>Kiểm tra kết quả</h2><p>${esc(l.verify)}</p><div class="callout"><b>⚠ LƯU Ý CHO MÔI TRƯỜNG HIỆN TẠI</b>${esc(l.warning)}</div></div>${l.quiz?`<section class="quiz"><h2>Câu hỏi tự luyện</h2><p>${esc(l.quiz.question)}</p><div class="quiz-options">${l.quiz.options.map((o,i)=>`<button data-quiz="${l.id}" data-answer="${i}">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join('')}</div><p class="quiz-feedback" id="feedback-${l.id}" role="status"></p></section>`:''}<p class="sources">Tham khảo bổ sung: <a href="${esc(l.source)}" target="_blank" rel="noopener">Tài liệu ↗</a><br>${esc(COURSE.scope)}</p></details><button class="done" data-done="${l.id}" aria-pressed="${completed.has(l.id)}">${completed.has(l.id)?'✓ Đã hoàn thành bài học':'○ Đánh dấu đã hoàn thành'}</button><p class="sources">${esc(l.evidence)}<br><a href="${COURSE.playlist}" target="_blank" rel="noopener">Playlist gốc · 37 video ↗</a></p>`}
function syncMenu(){const mobile=matchMedia('(max-width:760px)').matches,open=document.body.classList.contains('menu-open');$('#sidebar').inert=mobile&&!open;$('#menu').setAttribute('aria-expanded',String(open));}
function render(){let hash=location.hash||'#/';const match=hash.match(/^#\/(phan|bai)\/(\d+(?:\.\d+)?)$/);let body;if(hash==='#/'||hash==='#'){current='#/';body=cover();document.title=COURSE.name+' · Sổ tay tiếng Việt'}else if(match){const item=match[1]==='phan'?CHAPTERS.find(c=>c.id===+match[2]):LESSONS.find(l=>l.ref===match[2]);if(item){current=hash;opened.add(match[1]==='phan'?item.id:item.chapter);body=match[1]==='phan'?chapter(item):lesson(item);document.title=`${match[1]==='phan'?'Phần':'Bài'} ${match[1]==='phan'?item.id:item.ref}: ${item.title} · ${COURSE.name}`;save('last',current)}}if(body===undefined){current='';body='<div class="intro"><div class="number">404</div><h1>Không tìm thấy trang</h1><p class="lead">Đường dẫn này chưa có trong sổ tay.</p><a class="primary" href="#/">Về trang bìa →</a></div>';$('#edgePrev').style.display='none';$('#edgeNext').style.display='none'}$('#page').innerHTML=body+(current?nav():'');$('#page').classList.remove('animate');if(flip){void $('#page').offsetWidth;$('#page').classList.add('animate')}renderToc();updateProgress();document.body.classList.remove('menu-open');syncMenu();window.scrollTo(0,0);$('#page').focus({preventScroll:true})}
$('#toc').addEventListener('click',e=>{const b=e.target.closest('[data-chapter]');if(b){const n=+b.dataset.chapter;const toggled=filterLab.getAttribute('aria-pressed')==='true'?collapsedLabs:opened;toggled.has(n)?toggled.delete(n):toggled.add(n);renderToc()}});
$('#search').addEventListener('input',e=>{query=e.target.value;renderToc()});
$('#page').addEventListener('click',async e=>{const watch=e.target.closest('[data-watch]');if(watch){const l=LESSONS.find(l=>l.id===+watch.dataset.watch),host=$('#video-'+l.id);host.innerHTML=`<iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/${l.videoId}" title="${esc('Bài '+l.ref+': '+l.title)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`;watch.hidden=true;}const q=e.target.closest('[data-quiz]');if(q){const l=LESSONS.find(l=>l.id===+q.dataset.quiz),correct=+q.dataset.answer===l.quiz.correct;const f=$('#feedback-'+l.id);f.textContent=(correct?'✓ Chính xác. ':'Chưa đúng. ')+l.quiz.explanation;f.className='quiz-feedback '+(correct?'correct':'incorrect');q.closest('.quiz-options').querySelectorAll('button').forEach(b=>{b.classList.toggle('chosen',b===q)});}const done=e.target.closest('[data-done]');if(done){const n=+done.dataset.done;completed.has(n)?completed.delete(n):completed.add(n);save('completed',[...completed]);done.setAttribute('aria-pressed',String(completed.has(n)));done.textContent=completed.has(n)?'✓ Đã hoàn thành bài học':'○ Đánh dấu đã hoàn thành';updateProgress();renderToc();toast(completed.has(n)?'Đã lưu tiến độ học':'Đã bỏ đánh dấu hoàn thành')}const copy=e.target.closest('[data-copy]');if(copy){try{await navigator.clipboard.writeText(LESSONS.find(l=>l.id===+copy.dataset.copy).code);copy.textContent='Đã sao chép ✓';setTimeout(()=>{if(copy.isConnected)copy.textContent='Sao chép'},1800)}catch{toast('Hãy chọn và sao chép nội dung trong khung lệnh.')}}});
$('#reset').onclick=()=>{if(confirm('Đặt lại toàn bộ tiến độ hoàn thành đã lưu trên trình duyệt này?')){completed.clear();save('completed',[]);LESSONS.filter(l=>l.lab?.length).forEach(l=>save(labKey(l.id),[]));updateProgress();render();toast('Đã đặt lại tiến độ')}};
$('#theme').onclick=()=>{document.body.classList.toggle('light');save('theme',document.body.classList.contains('light')?'light':'dark');$('#theme').textContent=document.body.classList.contains('light')?'☀':'☾'};
function applyFont(){font=Math.max(14,Math.min(23,font));document.documentElement.style.setProperty('--size',font+'px');save('font',font)}$('#down').onclick=()=>{font--;applyFont()};$('#up').onclick=()=>{font++;applyFont()};
$('#flip').onclick=()=>{flip=!flip;save('flip',flip);$('#flip').setAttribute('aria-pressed',String(flip));toast(flip?'Đã bật hiệu ứng lật trang':'Đã tắt hiệu ứng lật trang')};$('#flip').setAttribute('aria-pressed',String(flip));
$('#menu').onclick=()=>{document.body.classList.toggle('menu-open');syncMenu()};$('#scrim').onclick=()=>{document.body.classList.remove('menu-open');syncMenu()};window.addEventListener('resize',syncMenu);
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,button,select,[contenteditable]')||e.altKey||e.metaKey||e.ctrlKey)return;const i=pages.findIndex(p=>p.path===current),p=e.key==='ArrowRight'?pages[i+1]:e.key==='ArrowLeft'?pages[i-1]:null;if(p){e.preventDefault();location.hash=p.path}if(e.key==='Escape'){document.body.classList.remove('menu-open');syncMenu()}});
if(read('theme','dark')==='light')document.body.classList.add('light');$('#theme').textContent=document.body.classList.contains('light')?'☀':'☾';applyFont();window.addEventListener('hashchange',render);render();
