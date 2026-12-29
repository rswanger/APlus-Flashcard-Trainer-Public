"use strict";
// All bundled decks are authored in decks/*.json.
// Open index.html locally for the generated offline bundle, or host the folder
// over HTTP(S) to read the JSON files directly.
async function loadDecks() {
    if (location.protocol === "file:") {
        if (!window.APLUS_DECKS) throw new Error("Offline deck bundle missing. Run build_decks.py.");
        return window.APLUS_DECKS;
    }
    async function readJSON(url) {
        const response = await fetch(url, { cache: "no-cache" });
        if (!response.ok) throw new Error("Could not load " + url);
        return response.json();
    }
    const manifest = await readJSON("decks/manifest.json");
    const groups = await Promise.all(manifest.map(m => readJSON("decks/" + m.file)));
    return {manifest, cards: groups.flat()};
}
function initialize(seed, manifest) {
'use strict';
const SEED=seed;
const KEY='a-plus-trainer-v1';
const names=Object.fromEntries(manifest.map(m=>[m.module,m.title]));
const $=id=>document.getElementById(id);
const clamp=n=>Number.isFinite(n)?Math.max(0,Math.min(5,Math.floor(n))):0;
const isMastered=(p,id)=>clamp(p[id]?.streak??0)===5;
function record(p,id,correct){const prev=p[id]||{};return {...p,[id]:{streak:correct?Math.min(5,clamp(prev.streak)+1):0,attempts:(prev.attempts||0)+1,correct:(prev.correct||0)+(correct?1:0)}}}
function shuffled(items){let a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a}
function validate(cards){if(!Array.isArray(cards)||cards.length>20000)throw Error('Invalid deck');return cards.map(c=>{if(!c||typeof c.id!=='string'||!c.id||c.id.length>150||!Number.isInteger(c.module)||c.module<1||c.module>999||typeof c.question!=='string'||!c.question.trim()||typeof c.answer!=='string'||!c.answer.trim()||c.question.length>3000||c.answer.length>10000||!['Fact','Term'].includes(c.kind))throw Error('Invalid card format');return {id:c.id,module:c.module,kind:c.kind,question:c.question,answer:c.answer}})}
function merge(a,b){const map=new Map(a.map(c=>[c.id,c]));for(const c of b)map.set(c.id,c);return [...map.values()]}
let deck=SEED, progress={}, selected=new Set(SEED.map(c=>c.module)), mode='mastery', types=new Set(['Term','Fact']), storageOK=true;
try{const raw=localStorage.getItem(KEY);if(raw){const saved=JSON.parse(raw);deck=merge(validate(saved.cards||[]),SEED);progress=cleanProgress(saved.progress,deck);selected=new Set(Array.isArray(saved.selected)?saved.selected:deck.map(c=>c.module));if(['mastery','practice','mastered'].includes(saved.mode))mode=saved.mode;if(Array.isArray(saved.types))types=new Set(saved.types.filter(t=>['Fact','Term'].includes(t)))}}catch(e){storageOK=false}
function cleanProgress(p,cards){const result={};for(const c of cards){const x=p?.[c.id];if(x&&typeof x==='object')result[c.id]={streak:clamp(x.streak),attempts:Number.isFinite(x.attempts)?Math.max(0,Math.floor(x.attempts)):0,correct:Number.isFinite(x.correct)?Math.max(0,Math.floor(x.correct)):0}}return result}
function save(){try{localStorage.setItem(KEY,JSON.stringify({cards:deck,progress,selected:[...selected],mode,types:[...types]}));storageOK=true;$('saveStatus').textContent='Progress saved locally'}catch(e){storageOK=false;$('saveStatus').textContent='Local save unavailable — export backup';$('saveStatus').style.color='var(--red)'}}
let queue=[],current=null,revealed=false,graded=false,lastId=null;
const filtered=()=>deck.filter(c=>selected.has(c.module)&&types.has(c.kind));
const eligible=()=>filtered().filter(c=>mode==='practice'||(mode==='mastered'?isMastered(progress,c.id):!isMastered(progress,c.id)));
const moduleLabel=m=>'Module '+m+' · '+(names[m]||'Study cards');
function next(reset=false){if(reset)queue=[];const choices=eligible(), allowed=new Set(choices.map(c=>c.id));queue=queue.filter(id=>allowed.has(id));if(!queue.length){queue=shuffled([...allowed]);if(queue.length>1&&queue[0]===lastId)[queue[0],queue[1]]=[queue[1],queue[0]]}const nextId=queue.shift();current=deck.find(c=>c.id===nextId)||null;revealed=false;graded=false;if(current)lastId=current.id;render()}
function renderModules(){const root=$('modules');root.replaceChildren();for(const m of [...new Set(deck.map(c=>c.module))].sort((a,b)=>a-b)){const label=document.createElement('label');label.className='module';const input=document.createElement('input');input.type='checkbox';input.checked=selected.has(m);input.addEventListener('change',()=>{input.checked?selected.add(m):selected.delete(m);changed()});const title=document.createElement('span');title.textContent=moduleLabel(m);const count=document.createElement('span');count.className='count';const cards=deck.filter(c=>c.module===m);count.textContent=cards.filter(c=>isMastered(progress,c.id)).length+'/'+cards.length;label.append(input,title,count);root.append(label)}}
function renderList(){const cards=filtered().filter(c=>isMastered(progress,c.id)),q=$('search').value.toLowerCase();$('listCount').textContent='('+cards.length+')';const list=$('list');list.replaceChildren();const match=cards.filter(c=>(c.question+' '+c.answer).toLowerCase().includes(q));if(!match.length){const p=document.createElement('p');p.className='small';p.textContent=cards.length?'No matches.':'Master a card five times in a row to see it here.';list.append(p);return}for(const c of match){const row=document.createElement('div');row.className='row';const detail=document.createElement('details');const s=document.createElement('summary');s.textContent=c.question;const p=document.createElement('p');p.textContent=moduleLabel(c.module)+'\n'+c.answer;detail.append(s,p);const b=document.createElement('button');b.className='btn ghost';b.textContent='Return to learning';b.onclick=()=>{progress[c.id]={...progress[c.id],streak:0};$('feedback').textContent='Returned to learning.';save();next(true)};row.append(detail,b);list.append(row)}}
function render(){const f=filtered(),m=f.filter(c=>isMastered(progress,c.id)).length;$('total').textContent=f.length;$('learning').textContent=f.length-m;$('masterCount').textContent=m;$('bar').style.width=(f.length?100*m/f.length:0)+'%';renderModules();renderList();document.querySelectorAll('.mode').forEach(b=>{b.classList.toggle('active',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))});$('terms').checked=types.has('Term');$('facts').checked=types.has('Fact');$('toprow').hidden=!current;$('skip').disabled=!current||graded;$('reveal').disabled=!current;$('reveal').hidden=!current||revealed;$('right').hidden=!current||!revealed||graded;$('wrong').hidden=!current||!revealed||graded;$('next').hidden=!current||!graded;$('answer').hidden=!current||!revealed;
if(!current){$('faceLabel').textContent='Study deck';$('prompt').textContent=!f.length?'Choose at least one module and card type.':mode==='mastery'?'All selected cards are mastered!':mode==='mastered'?'No mastered cards in this selection yet.':'No cards available.';return}
$('category').textContent=moduleLabel(current.module)+' · '+current.kind;$('faceLabel').textContent=graded?'Review your result':revealed?'Answer revealed':'Recall the answer';$('prompt').textContent=current.question;$('answer').textContent=current.answer;const streak=clamp(progress[current.id]?.streak??0),box=$('streak');box.replaceChildren();for(let i=0;i<5;i++){const dot=document.createElement('span');dot.className='dot'+(i<streak?' on':'');box.append(dot)}const label=document.createElement('span');label.textContent=streak===5?'5/5 · Mastered':streak+'/5';box.append(label)}
function changed(){$('feedback').textContent='';save();next(true)}
function reveal(){if(current&&!revealed){revealed=true;render()}}
function grade(correct){if(!current||!revealed||graded)return;graded=true;const id=current.id;const before=clamp(progress[id]?.streak??0);progress=record(progress,id,correct);const after=progress[id].streak;$('feedback').textContent=correct?(after===5&&before<5?'Mastered! Five consecutive correct recalls.':'Correct recall — '+after+'/5.'):(before===5?'Returned to learning.':'Streak reset. It will appear again.');save();render()}
$('reveal').onclick=reveal;$('right').onclick=()=>grade(true);$('wrong').onclick=()=>grade(false);$('next').onclick=()=>{if(graded){$('feedback').textContent='';next()}};$('skip').onclick=()=>{if(current&&!graded){$('feedback').textContent='Skipped — streak unchanged.';next()}};
document.querySelectorAll('.mode').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;changed()});
$('all').onclick=()=>{selected=new Set(deck.map(c=>c.module));changed()};$('none').onclick=()=>{selected.clear();changed()};
$('terms').onchange=()=>{$('terms').checked?types.add('Term'):types.delete('Term');changed()};$('facts').onchange=()=>{$('facts').checked?types.add('Fact'):types.delete('Fact');changed()};$('search').oninput=renderList;
$('reset').onclick=()=>{if(!filtered().length)return;if(confirm('Reset learning streaks and history for '+filtered().length+' selected cards?')){for(const c of filtered())delete progress[c.id];changed()}};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify({format:'a-plus-trainer',version:1,cards:deck,progress},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='A-plus-flashcards-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{const file=$('file').files[0];if(!file)return;try{const data=JSON.parse(await file.text()),incoming=validate(Array.isArray(data)?data:data.cards);const withProgress=!Array.isArray(data)&&data.progress&&typeof data.progress==='object';if(withProgress&&!confirm('Merge '+incoming.length+' cards and restore progress for cards in this backup?'))return;const oldModules=new Set(deck.map(c=>c.module));deck=merge(merge(deck,incoming),SEED);if(withProgress)progress={...progress,...cleanProgress(data.progress,deck)};for(const c of incoming)if(!oldModules.has(c.module))selected.add(c.module);changed();$('feedback').textContent='Imported '+incoming.length+' cards.'}catch(e){alert('Could not import this file. Choose a valid trainer backup or card-deck JSON.')}finally{$('file').value=''}};
document.addEventListener('keydown',e=>{if(e.repeat||['INPUT','TEXTAREA','SELECT','BUTTON','SUMMARY'].includes(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Space'&&current&&!revealed){e.preventDefault();reveal()}else if(e.key==='1'&&revealed)grade(false);else if(e.key==='2'&&revealed)grade(true);else if(e.key==='Enter'&&graded){e.preventDefault();$('next').click()}else if(e.key.toLowerCase()==='s'&&current&&!graded){$('feedback').textContent='Skipped — streak unchanged.';next()}});
save();next(true);
}
loadDecks().then(({cards, manifest}) => initialize(cards, manifest)).catch(error => {
    document.getElementById("prompt").textContent = "Unable to load the study deck.";
    document.getElementById("saveStatus").textContent = "Deck load failed";
    document.getElementById("feedback").textContent = error.message;
    document.getElementById("reveal").disabled = true;
});
