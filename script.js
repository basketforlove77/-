'use strict';
const key='mini-task-manager-v1';
const form=document.querySelector('#form'), input=document.querySelector('#task'), list=document.querySelector('#list'), status=document.querySelector('#status'), progress=document.querySelector('#progress'), warning=document.querySelector('#warning');
let tasks=[];
try { const data=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(data)) tasks=data.filter(t=>t&&typeof t.text==='string'&&typeof t.done==='boolean'); } catch { warning.textContent='Не вдалося прочитати збережені завдання.'; }
function save(){try{localStorage.setItem(key,JSON.stringify(tasks));warning.textContent='';}catch{warning.textContent='Завдання не вдалося зберегти у браузері.';}}
function render(){
 list.replaceChildren();
 tasks.forEach((task,i)=>{
 const li=document.createElement('li'), label=document.createElement('label'), check=document.createElement('input'), span=document.createElement('span'), remove=document.createElement('button');
 check.type='checkbox';check.checked=task.done;span.textContent=task.text;li.classList.toggle('done',task.done);
 check.addEventListener('change',()=>{task.done=check.checked;li.classList.toggle('done',task.done);save();updateProgress();});
 remove.type='button';remove.textContent='Видалити';remove.setAttribute('aria-label','Видалити: '+task.text);
 remove.addEventListener('click',()=>{tasks.splice(i,1);save();render();input.focus();});
 label.append(check,span);li.append(label,remove);list.append(li);
 });updateProgress();
}
function updateProgress(){const done=tasks.filter(t=>t.done).length;status.textContent='Виконано: '+done+' з '+tasks.length;progress.max=tasks.length||1;progress.value=done;}
form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text)return;tasks.push({text,done:false});save();render();form.reset();input.focus();});
render();