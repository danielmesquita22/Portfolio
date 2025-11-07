document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
    e.preventDefault();
    const id=this.getAttribute('href');
    if(id==='#') return;
    const el=document.querySelector(id);
    if(!el) return;
    el.scrollIntoView({behavior:'smooth',block:'start'});
    });
});