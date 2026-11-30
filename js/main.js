
(function(){
var b=document.getElementById('bg'),p=document.getElementById('panel'),s=document.getElementById('scrim');
function t(o){document.documentElement.style.overflow=o?'hidden':'';b.setAttribute('aria-label',o?'Затвори менюто':'Отвори менюто');p.classList.toggle('open',o);s.classList.toggle('open',o);b.setAttribute('aria-expanded',o);}
b.onclick=function(){t(!p.classList.contains('open'))};
document.getElementById('cl').onclick=s.onclick=function(){t(false)};
p.querySelectorAll('a').forEach(function(a){a.onclick=function(){t(false)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')t(false)});
if(document.getElementById('f')){
try{var sv=sessionStorage.getItem('quiz');if(sv){var qd=JSON.parse(sv);sessionStorage.removeItem('quiz');var ff=document.getElementById('f');ff.elements.s.value='Монтаж на парно';ff.elements.m.value='Монтаж на парно – отговори от въпросите:\n'+qd.map(function(x){return x[0]+': '+x[1]}).join('\n');}}catch(e){}
document.getElementById('f').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),ph=e.target.elements.p;
if(!d.get('p').trim()&&!d.get('em').trim()){ph.setCustomValidity('Попълнете телефон или имейл.');ph.reportValidity();return;}
location.href='mailto:office@example.bg?subject='+encodeURIComponent('Заявка: '+d.get('s'))+'&body='+encodeURIComponent('Име: '+d.get('n')+'\nТелефон: '+d.get('p')+'\nИмейл: '+d.get('em')+'\n\n'+d.get('m')+'\n\nСъгласие за обаждане/имейл по заявката: ДА ('+new Date().toLocaleString('bg-BG')+')');};
document.getElementById('f').addEventListener('input',function(){this.elements.p.setCustomValidity('')});
}
})();

(function(){
var root=document.getElementById('quiz');if(!root)return;
var body=root.querySelector('.qbody'),res=root.querySelector('.qres');
var Q=[
{k:'Имот',t:'Какъв е имотът?',o:['Апартамент','Къща','Офис или обект']},
{k:'Задача',t:'Какво искате да направите?',o:['Ново парно','Смяна на старо парно','Не съм сигурен/на']},
{k:'Площ',t:'Каква е приблизителната площ?',o:['До 60 м²','60–120 м²','Над 120 м²']}];
var NOTE={'Ново парно':'При ново строителство или основен ремонт е най-удобно парното да се планира преди финишните настилки.','Смяна на старо парно':'Майсторът ще огледа съществуващата инсталация и ще ви каже цената, преди да започне.','Не съм сигурен/на':'Няма проблем – при огледа ще определим какво е нужно.'};
var a=[],i=0;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function show(){
res.hidden=true;body.hidden=false;body.textContent='';
var fs=el('fieldset'),lg=el('legend',null,Q[i].t);lg.tabIndex=-1;
fs.appendChild(lg);
var pr=el('p','qprog','Въпрос '+(i+1)+' от '+Q.length);
var box=el('div','qopts');
Q[i].o.forEach(function(o){var b=el('button','qo',o);b.type='button';b.onclick=function(){a[i]=o;i++;i<Q.length?show():done()};box.appendChild(b)});
fs.appendChild(box);
if(i>0){var bk=el('button','qback','← Назад');bk.type='button';bk.onclick=function(){i--;show()};fs.appendChild(bk)}
body.appendChild(pr);body.appendChild(fs);lg.focus({preventScroll:true});
}
function done(){
body.hidden=true;res.hidden=false;
var ul=res.querySelector('.qsum');ul.textContent='';
Q.forEach(function(q,n){var li=el('li');li.appendChild(el('strong',null,q.k+': '));li.appendChild(document.createTextNode(a[n]));ul.appendChild(li)});
res.querySelector('.qnote').textContent=NOTE[a[1]]||'';
res.querySelector('h3').tabIndex=-1;res.querySelector('h3').focus({preventScroll:true});
}
res.querySelector('[data-q]').addEventListener('click',function(){try{sessionStorage.setItem('quiz',JSON.stringify(Q.map(function(q,n){return [q.k,a[n]]})))}catch(e){}});
res.querySelector('.qre').onclick=function(){a=[];i=0;show()};
show();
})();
