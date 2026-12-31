const input=document.getElementById('search');
const sections=[...document.querySelectorAll('main section')];
const none=document.getElementById('noresults');
input.addEventListener('input',()=>{
  const q=input.value.trim().toLowerCase();
  let visible=0;
  for(const s of sections){
    const hay=(s.textContent+' '+(s.dataset.search||'')).toLowerCase();
    const show=!q||hay.includes(q);
    s.classList.toggle('hidden',!show);
    if(show)visible++;
  }
  none.classList.toggle('hidden',visible>0);
});
