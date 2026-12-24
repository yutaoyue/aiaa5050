// Click a figure to enlarge it. Without this script the link opens the picture itself.
(function(){
  if(!window.HTMLDialogElement) return;
  var d=document.createElement('dialog'), i=new Image(), p=document.createElement('p'), b=document.createElement('button');
  d.className='lb'; b.type='button'; b.textContent='×'; b.setAttribute('aria-label','Close'); d.append(b,i,p); document.body.append(d);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.fig a'); if(!a||e.ctrlKey||e.metaKey||e.shiftKey) return;
    e.preventDefault(); var m=a.querySelector('img'); i.src=a.href; i.alt=m.alt; p.textContent=a.dataset.cap||m.alt; d.showModal();
  });
  d.addEventListener('click',function(){d.close()});
})();
