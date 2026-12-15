'use strict';
(() => {
  const course = window.STUDY_COURSE, days = course.days;
  const key = 'math2320-readiness-v2'; // Preserve previous browser progress when possible.
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const math = s => window.MATH_HTML[s] || esc(s);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  let state = {schema_version:'3.0',course_id:course.course_id,days:{}};
  let persistent = true, current = 0, timerEnd = null, timerRemaining = 900, timerPreset = 900, blobUrl = null;
  try { const old = JSON.parse(localStorage.getItem(key) || 'null'); if (old && old.course_id === course.course_id && old.days) state = old; } catch (_) { persistent = false; }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) { persistent = false; }
    if (!persistent) $('storageNote').textContent = 'This viewer cannot persist locally. Export progress before closing it.';
  }
  function record(d) {
    return state.days[d.id] || (state.days[d.id] = {commute_done:false,desk_done:false,checked_done:false,answers:{},error_note:''});
  }
  function complete(d) { const r = record(d); return r.commute_done && r.desk_done && r.checked_done; }
  function gate(d) {
    const r = record(d), ids = d.core_problem_ids;
    const n = ids.filter(id => r.answers[id] === 'independent').length;
    const assessed = ids.filter(id => r.answers[id] && r.answers[id] !== 'unattempted').length;
    return {n,assessed,pass:n >= d.gate.independent_required && d.gate.required_problem_ids.every(id => r.answers[id] === 'independent')};
  }
  function updateNav() {
    $('progressSummary').textContent = `${days.filter(complete).length} of 28 days completed | 45-minute daily cap`;
    document.querySelectorAll('[data-day]').forEach(b => {
      const i = Number(b.dataset.day);
      b.className = (i === current ? 'current ' : '') + (complete(days[i]) ? 'complete' : '');
      b.setAttribute('aria-current', i === current ? 'step' : 'false');
    });
    $('daySelect').value = current;
  }
  function question(p, r) {
    const options = [['unattempted','Not attempted'],['independent','Correct independently'],['repaired','Correct after hint / repair'],['not_yet','Not yet correct']];
    return `<article class="problem"><h3>${esc(p.id)} <span class="meta">about ${p.estimated_minutes} min</span></h3><p>${math(p.prompt)}</p>
      <details><summary>Hint</summary><p class="hint">${math(p.hint)}</p></details>
      <details><summary>Reveal worked solution</summary><div class="solution"><p><strong>Answer:</strong> ${math(p.answer)}</p><ol>${p.steps.map(s=>`<li>${math(s)}</li>`).join('')}</ol></div></details>
      <div class="statusrow"><label for="status-${p.id}">My result</label><select id="status-${p.id}" data-problem="${p.id}">${options.map(([v,t])=>`<option value="${v}" ${(r.answers[p.id] || 'unattempted') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div></article>`;
  }
  function setTimer(seconds) {
    timerEnd = null; timerPreset = seconds; timerRemaining = seconds;
    if ($('timer')) $('timer').textContent = fmt(timerRemaining);
  }
  function render() {
    const d = days[current], r = record(d), g = gate(d);
    if (blobUrl) { URL.revokeObjectURL(blobUrl); blobUrl = null; }
    const core = d.practice.filter(p=>p.group === 'core'), extra = d.practice.filter(p=>p.group === 'additional');
    $('dayContent').innerHTML = `
    <section class="card dayhead"><div class="meta">DAY ${String(d.number).padStart(2,'0')} | ${esc(d.date)} | 45-MINUTE CAP</div><h2>${esc(d.title)}</h2><span class="badge">${esc(d.stage)}</span><p>${esc(d.objective)}</p>
    <div class="navbuttons"><button id="previous" ${current === 0 ? 'disabled' : ''}>Previous day</button><button id="next" ${current === days.length-1 ? 'disabled' : ''}>Next day</button></div>
    <div class="stepbar"><label><input type="checkbox" data-step="commute_done" ${r.commute_done?'checked':''}>Lesson completed</label><label><input type="checkbox" data-step="desk_done" ${r.desk_done?'checked':''}>Desk work attempted</label><label><input type="checkbox" data-step="checked_done" ${r.checked_done?'checked':''}>Answers checked / repair logged</label></div></section>
    <section class="card"><h2>1. Condensed lesson | about ${d.commute_minutes} minutes</h2>
    <p>One explanation and worked example, then one brief review. Two 15-second pauses; no automatic repeats. Runtime is estimated at 130 words per minute, not measured audio.</p>
    <p class="notice"><strong>New audio is not included.</strong> Use the full script OR teaching plus review. The full script already contains both components.</p>
    <div class="audiobuttons"><button data-audio="full_session">Load my full lesson</button><button data-audio="teaching">Load teaching only</button><button data-audio="recall">Load review only</button></div>
    <audio id="audio" controls preload="none"></audio><p id="audioLabel" class="meta">Place your generated files in the day folder, then use a Load button, or choose an audio file below.</p>
    <label for="localAudio">Choose your generated audio file</label><input id="localAudio" type="file" accept="audio/*">
    <p><a href="${esc(d.assets.transcript)}">Full transcript</a> | <a href="${esc(d.assets.teaching_transcript)}">Teaching</a> | <a href="${esc(d.assets.recall_transcript)}">Review</a> | <a href="${esc(d.assets.audio_segments)}">Speech / pause segments</a></p>
    <details><summary>Read the condensed lesson</summary><div class="concept">${d.teaching_transcript.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}<h3>One brief review</h3>${d.audio_review.map(q=>`<p><strong>${esc(q.question)}</strong></p><p class="muted">Think for 15 seconds.</p><details><summary>Answer</summary><p>${esc(q.answer)}</p></details>`).join('')}</div></details></section>
    <section class="card"><h2>2. Written lesson reference</h2><div class="rulebox">${d.rules.map(s=>`<div class="mathline">${math('$'+s+'$')}</div>`).join('')}</div>
    <details><summary>Detailed reference</summary>${d.concept.split('\n\n').map(s=>`<p>${esc(s)}</p>`).join('')}</details>
    <details><summary>Worked example</summary><p>${math(d.example.prompt)}</p><ol>${d.example.steps.map(s=>`<li>${math(s)}</li>`).join('')}</ol></details>
    <p><strong>Avoid:</strong> ${esc(d.common_error)}</p><p class="meta">Textbook orientation: ${esc(d.zill)}. <a href="${esc(d.reference_url)}" target="_blank" rel="noopener">Optional reference</a></p></section>
    <section class="card"><h2>3. Desk work | ${d.desk_minutes} minutes available</h2><p>${d.desk_plan.map(p=>`<strong>${p.minutes} min:</strong> ${esc(p.task)}`).join(' ')}</p>
    <div class="timer" id="timer" role="timer">${fmt(timerRemaining)}</div><div class="timercontrols"><button id="timerStart">Start / resume</button><button id="timerPause">Pause</button><button id="timerReset">Reset</button></div>
    <div class="timercontrols"><button data-timer="15">Core: 15 min</button><button data-timer="20">Added practice: 20 min</button><button data-timer="${d.desk_minutes}">Full desk: ${d.desk_minutes} min</button></div>
    <p class="muted">Stop at the budget, not after forcing every question. Adjust desk time to your actual generated audio. Repair core gaps before extra work.</p>
    <h3>Core P questions | original assignment</h3>${core.map(p=>question(p,r)).join('')}
    <h3>Additional X questions | four new problems</h3><p>Use the added time to work independently. A hinted or corrected answer is recorded as repaired, not independent.</p>${extra.map(p=>question(p,r)).join('')}</section>
    <section class="card"><h2>4. Check, repair, and stop</h2><div id="gate" class="gate ${g.pass?'pass':g.assessed?'repair':''}"><strong id="gateScore">${g.n} of ${core.length} core questions independently correct</strong><p>${esc(d.gate.message)}</p></div>
    <label for="errorNote"><h3>One-line error log</h3></label><textarea id="errorNote" placeholder="First wrong step -> corrected rule -> problem to retry">${esc(r.error_note)}</textarea>
    <details><summary>Targeted core repair</summary><p>${esc(d.repair.action)}</p><p>${math(d.repair.prompt)}</p><details><summary>Repair answer</summary><p>${math(d.repair.answer)}</p></details></details>
    <p><a href="${esc(d.assets.practice)}">All questions</a> | <a href="${esc(d.assets.solutions)}">All worked solutions</a> | <a href="${esc(d.assets.calendar_text)}">Calendar text</a></p></section>`;
    $('previous').onclick=()=>go(current-1); $('next').onclick=()=>go(current+1);
    document.querySelectorAll('[data-step]').forEach(el=>el.onchange=()=>{r[el.dataset.step]=el.checked;save();updateNav();});
    const audio=$('audio');
    audio.onerror=()=>{$('audioLabel').textContent='Audio not found or not playable yet. Generate the selected file, or use Choose your generated audio file.';};
    audio.onloadedmetadata=()=>{if(Number.isFinite(audio.duration))$('audioLabel').textContent=`Loaded audio runtime: ${fmt(audio.duration)}. Keep total study time within 45 minutes.`;};
    document.querySelectorAll('[data-audio]').forEach(el=>el.onclick=()=>{const a=d.audio[el.dataset.audio];audio.pause();audio.src=a.path;audio.load();$('audioLabel').textContent=a.title+' | '+a.path;});
    $('localAudio').onchange=e=>{const file=e.target.files[0];if(!file)return;if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=URL.createObjectURL(file);audio.pause();audio.src=blobUrl;audio.load();$('audioLabel').textContent=file.name;};
    document.querySelectorAll('[data-problem]').forEach(el=>el.onchange=()=>{r.answers[el.dataset.problem]=el.value;save();const z=gate(d);$('gateScore').textContent=`${z.n} of ${core.length} core questions independently correct`;$('gate').className='gate '+(z.pass?'pass':z.assessed?'repair':'');});
    $('errorNote').oninput=e=>{r.error_note=e.target.value;save();};
    document.querySelectorAll('[data-timer]').forEach(el=>el.onclick=()=>setTimer(Number(el.dataset.timer)*60));
    $('timerStart').onclick=()=>{if(timerRemaining<=0)timerRemaining=timerPreset;timerEnd=Date.now()+timerRemaining*1000;};
    $('timerPause').onclick=()=>{if(timerEnd)timerRemaining=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));timerEnd=null;};
    $('timerReset').onclick=()=>setTimer(timerPreset);
    updateNav();
  }
  function go(i) {current=Math.max(0,Math.min(days.length-1,i));setTimer(900);history.replaceState(null,'','#'+days[current].id);render();}
  $('daySelect').innerHTML=days.map((d,i)=>`<option value="${i}">Day ${String(d.number).padStart(2,'0')} | ${esc(d.title)}</option>`).join('');
  $('daySelect').onchange=e=>go(Number(e.target.value));
  $('dayNav').innerHTML=days.map((d,i)=>`<button data-day="${i}" title="${esc(d.title)}">${d.number}</button>`).join('');
  document.querySelectorAll('[data-day]').forEach(el=>el.onclick=()=>go(Number(el.dataset.day)));
  $('exportProgress').onclick=()=>{state.exported_at=new Date().toISOString();const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='math2320_progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  $('importProgress').onchange=async e=>{
    try {
      const file=e.target.files[0];if(!file)return;
      const incoming=JSON.parse(await file.text());
      if(incoming.course_id!==course.course_id || !incoming.days || typeof incoming.days!=='object')throw Error('Wrong course or invalid progress file.');
      const clean={schema_version:'3.0',course_id:course.course_id,days:{}};
      for(const d of days){const a=incoming.days[d.id];if(!a)continue;const answers={};
        for(const p of d.practice){if(['unattempted','independent','repaired','not_yet'].includes(a.answers?.[p.id]))answers[p.id]=a.answers[p.id];}
        clean.days[d.id]={commute_done:a.commute_done===true,desk_done:a.desk_done===true,checked_done:a.checked_done===true,answers,error_note:typeof a.error_note==='string'?a.error_note.slice(0,20000):''};}
      state=clean;save();render();$('importMessage').textContent='Progress imported. Existing core IDs were retained; new questions start unattempted.';
    } catch(err) {$('importMessage').textContent='Import failed: '+err.message;}
  };
  setInterval(()=>{if(timerEnd){timerRemaining=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));if($('timer'))$('timer').textContent=fmt(timerRemaining);if(timerRemaining===0){timerEnd=null;$('timer').textContent='Block complete. Check your budget before continuing.';}}},250);
  const match=location.hash.match(/^#day-(\d{2})$/);current=match?Math.max(0,Math.min(days.length-1,Number(match[1])-1)):Math.max(0,days.findIndex(d=>!complete(d)));
  render();save();
})();
