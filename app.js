const dialog=document.querySelector('dialog'),media=document.querySelector('.media');
document.querySelectorAll('[data-zoom],[data-video]').forEach(link=>{
 link.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||!dialog.showModal)return;
  e.preventDefault();
  const video=link.hasAttribute('data-video');
  const item=document.createElement(video?'video':'img');
  item.src=link.href;
  if(video){item.controls=true;item.playsInline=true;item.muted=true}
  else item.alt=link.querySelector('img').alt;
  media.replaceChildren(item);dialog.showModal();
  if(video)item.play().catch(()=>{});
 })
});
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{if(!dialog.open)media.replaceChildren()};
const photos=[['angled_final_cover.JPG','Completed six-legged robot'],['hexapod-assembly-1.jpg','Frame assembly in the machine shop'],['team_picture.jpg','Team 2 with the completed robot']];
let current=0;
document.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>{
 current=(current+Number(btn.dataset.step)+photos.length)%photos.length;
 const shot=document.querySelector('#shot');
 shot.src='assets/'+photos[current][0];shot.alt=photos[current][1];
 document.querySelector('#counter').textContent='0'+(current+1)+' / 03';
});
