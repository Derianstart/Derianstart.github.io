const API='https://derian-ai.davidmatthew6767.workers.dev/';
let TOKEN='',busy=false;try{TOKEN=localStorage.getItem('token')||''}catch(e){}
async function api(o){
  try{const r=await(await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:TOKEN,...o})})).json();
    if(r.login){localStorage.removeItem('token');location.replace('account.html')}return r}
  catch(e){return{error:'No connection. Check your internet and try again.'}}
}
function badge(n){let b=document.getElementById('coins');if(!b){b=document.createElement('div');b.id='coins';b.style.cssText='position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));background:#0b0b0b;color:#f6dd85;border:2px solid #d9b44a;border-radius:99px;padding:.4rem .9rem;z-index:20';document.body.append(b)}b.textContent=n+' credits'}
async function pay(kind){
  if(busy)return false;
  if((kind=='pdf'||kind=='csv')&&window.Capacitor){alert('Downloads work on the website, not in the app yet. You were not charged.');return false}
  busy=true;const r=await api({action:'spend',kind});busy=false;
  if(r.error){alert(r.error);return false}badge(r.credits);return true;
}
