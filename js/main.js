
(function(){
var b=document.getElementById('bg'),p=document.getElementById('panel'),s=document.getElementById('scrim');
function t(o){document.documentElement.style.overflow=o?'hidden':'';b.setAttribute('aria-label',o?'Затвори менюто':'Отвори менюто');p.classList.toggle('open',o);s.classList.toggle('open',o);b.setAttribute('aria-expanded',o);}
b.onclick=function(){t(!p.classList.contains('open'))};
document.getElementById('cl').onclick=s.onclick=function(){t(false)};
p.querySelectorAll('a').forEach(function(a){a.onclick=function(){t(false)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')t(false)});
if(document.getElementById('f')){
document.getElementById('f').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),ph=e.target.elements.p;
if(!d.get('p').trim()&&!d.get('em').trim()){ph.setCustomValidity('Попълнете телефон или имейл.');ph.reportValidity();return;}
location.href='mailto:office@example.bg?subject='+encodeURIComponent('Заявка: '+d.get('s'))+'&body='+encodeURIComponent('Име: '+d.get('n')+'\nТелефон: '+d.get('p')+'\nИмейл: '+d.get('em')+'\n\n'+d.get('m')+'\n\nСъгласие за обаждане/имейл по заявката: ДА ('+new Date().toLocaleString('bg-BG')+')');};
document.getElementById('f').addEventListener('input',function(){this.elements.p.setCustomValidity('')});
}
})();
