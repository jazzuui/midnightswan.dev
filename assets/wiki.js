{const q=document.getElementById('q'),box=document.getElementById('hits'),menu=document.getElementById('menu'),open=document.getElementById('open');let at=-1;
open.onclick=()=>{open.setAttribute('aria-expanded',menu.classList.toggle('show'))};
const find=t=>{const w=t.toLowerCase().split(/\s+/).filter(Boolean);if(!w.length)return null;const o=[];for(const p of PAGES){const title=p[0].toLowerCase(),head=p[1].toLowerCase(),text=p[3].toLowerCase();let s=0;for(const x of w){const n=(title.includes(x)?(p[1]?3:9):0)+(head.includes(x)?8:0)+(text.includes(x)?2:0);if(!n){s=0;break}s+=n}if(s)o.push([s,p])}return o.sort((a,b)=>b[0]-a[0]).slice(0,9)};
const part=(t,x)=>{const i=Math.max(0,t.toLowerCase().indexOf(x)-40);let s=t.slice(i,i+125);if(i)s='... '+s.slice(s.indexOf(' ')+1);return s+(i+125<t.length?' ...':'')};
const show=()=>{const r=find(q.value);at=-1;box.replaceChildren();box.hidden=!r;if(!r)return;if(!r.length){const p=document.createElement('p');p.textContent='Nothing found. Try a shorter word.';box.append(p)}
for(const [,p] of r){const a=document.createElement('a'),s=document.createElement('small');a.href=p[2];a.append(p[1]?p[0]+': '+p[1]:p[0]);s.textContent=part(p[3],q.value.toLowerCase().trim().split(/\s+/)[0]);a.append(s);box.append(a)}};
q.oninput=show;q.onfocus=()=>{if(q.value)show()};
q.onkeydown=e=>{const a=[...box.querySelectorAll('a')];if(e.key==='Escape'){box.hidden=true;q.blur()}else if(a.length&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();at=(at+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('on',i===at));a[at].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'&&a.length)a[Math.max(0,at)].click()};
document.addEventListener('click',e=>{if(!e.target.closest('.find'))box.hidden=true;else if(e.target.closest('a'))box.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus()}})}
