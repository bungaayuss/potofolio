document.querySelectorAll('.sw button').forEach(function(b){b.addEventListener('click',function(){
document.body.dataset.view=b.dataset.v;
document.querySelectorAll('.sw button').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});

/* Animasi scroll: jenis animasi diatur di daftar ini */
(function(){
var map=[
['.hd','up'],['.about > div:first-child','left'],['.facts .fact','right'],
['.ed .cd','zoom'],['.sv .cd','up'],['.steps li','up'],['.sk','up'],
['.cs','up'],['.pr:nth-child(odd)','left'],['.pr:nth-child(even)','right'],
['.tl li','left'],['.cert .cd','zoom'],['.gal > figure','zoom'],
['.ct','zoom'],['.apps a','pop'],['.cvb','up'],['footer .w','up']];
var els=[];
map.forEach(function(m){document.querySelectorAll(m[0]).forEach(function(e,i){
if(e.dataset.a)return;e.dataset.a=m[1];e.style.setProperty('--d',(i%4*0.12)+'s');els.push(e)})});
function count(e){var t=e.textContent.trim();if(!/^\d+(\.\d+)?$/.test(t))return;
var to=parseFloat(t),dec=(t.split('.')[1]||'').length,s=null;
function f(ts){if(!s)s=ts;var p=Math.min((ts-s)/1200,1);e.textContent=(to*p).toFixed(dec);if(p<1)requestAnimationFrame(f)}
requestAnimationFrame(f)}
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(list){list.forEach(function(x){if(x.isIntersecting){
x.target.classList.add('in');x.target.querySelectorAll('.big,.fact b').forEach(count);io.unobserve(x.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(e){io.observe(e)});
var bar=document.createElement('div');bar.className='bar';document.body.appendChild(bar);
addEventListener('scroll',function(){var d=document.documentElement;bar.style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%'},{passive:true});
})();

/* Menu: warna berubah saat dipilih dan saat bagian terlihat */
(function(){
var links=[].slice.call(document.querySelectorAll('nav a[href^="#"]'));
function set(id){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id)})}
links.forEach(function(a){a.addEventListener('click',function(){set(a.getAttribute('href').slice(1))})});
if(!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting)set(x.target.id)})},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)io.observe(s)});
})();

(function(){var cv=document.getElementById('cover');if(!cv||!('IntersectionObserver' in window))return;
new IntersectionObserver(function(l){if(l[0].isIntersecting)document.querySelectorAll('nav a.on').forEach(function(a){a.classList.remove('on')})},{rootMargin:'-45% 0px -50% 0px'}).observe(cv)})();

/* Slider foto proyek: tambahkan <img> di dalam <div class="sl"> */
document.querySelectorAll('.sl').forEach(function(s){
var im=[].slice.call(s.querySelectorAll('img'));if(!im.length)return;
var i=0,dots=[];
function show(n){i=(n+im.length)%im.length;im.forEach(function(x,k){x.classList.toggle('on',k===i)});dots.forEach(function(d,k){d.classList.toggle('on',k===i)})}
if(im.length>1){
var pv=document.createElement('button'),nx=document.createElement('button'),dt=document.createElement('div');
pv.className='nv pv';nx.className='nv nx';dt.className='dt';pv.textContent='\u2039';nx.textContent='\u203A';
pv.setAttribute('aria-label','Foto sebelumnya');nx.setAttribute('aria-label','Foto berikutnya');
pv.onclick=function(){show(i-1)};nx.onclick=function(){show(i+1)};
im.forEach(function(_,k){var d=document.createElement('i');d.onclick=function(){show(k)};dt.appendChild(d);dots.push(d)});
s.appendChild(pv);s.appendChild(nx);s.appendChild(dt);
var x0=null;s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
s.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(d<0?i+1:i-1);x0=null});}
show(0)});
/* Perbesar foto saat diklik (galeri, proyek, sertifikat) */
(function(){var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><button aria-label="Tutup">\u00D7</button>';document.body.appendChild(lb);
var im=lb.querySelector('img');
document.addEventListener('click',function(e){var t=e.target;
if(lb.classList.contains('on')){lb.classList.remove('on');return}
var f=t.closest('.gi,.sl,.sp');if(!f||t.closest('button')||t.closest('.dt'))return;
var p=f.querySelector('img.on')||f.querySelector('img');if(!p)return;im.src=p.currentSrc||p.src;im.alt=p.alt;lb.classList.add('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})})();
