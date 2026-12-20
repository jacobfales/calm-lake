{
const css=`#mhbar{position:fixed;z-index:99999;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 16px);display:flex;gap:4px;padding:6px;border-radius:999px;background:rgba(13,21,28,.9);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid #243440;box-shadow:0 10px 30px rgba(0,0,0,.18);font:600 12.5px Lexend,-apple-system,system-ui,sans-serif}
#mhbar a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-decoration:none;color:#9fb0b5;padding:8px 20px;border-radius:999px;min-height:52px;min-width:84px}
#mhbar a.on{background:#eef2f1;color:#0d151c}
#mhbar svg{width:22px;height:22px}
body{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}
.fab{bottom:calc(env(safe-area-inset-bottom,0px) + 96px)!important}
@media(max-width:700px){#mhbar{left:0;right:0;bottom:0;transform:none;justify-content:space-around;border-radius:0;border-width:1px 0 0;box-shadow:none;padding:6px 8px calc(env(safe-area-inset-bottom,0px) + 6px)}#mhbar a{min-width:0;flex:1;padding:6px 4px;border-radius:14px}#mhbar a.on{background:none;color:#f39276}.fab{bottom:calc(env(safe-area-inset-bottom,0px) + 80px)!important}}`;
const I={poster:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
learn:'<path d="M4 19V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h12"/><path d="M9 7h5"/>',
breathe:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M5.2 18.8l1.4-1.4M17.4 6.6l1.4-1.4"/>',
tools:'<path d="M7 17a4 4 0 1 1 .9-7.9A5.5 5.5 0 0 1 18.5 11 3 3 0 0 1 18 17z"/><path d="M12 21v-5M9.5 18.5 12 16l2.5 2.5"/>'};
const T=[['tools','Tools','index.html#tools'],['learn','Learn','index.html#learn'],['breathe','Breathe','index.html#breathe'],['poster','Poster','poster.html']];
const page=location.pathname.split('/').pop();
const lit=page.startsWith('poster')?'poster':page==='reset.html'?'breathe':'learn';
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const n=document.createElement('nav');n.id='mhbar';n.setAttribute('aria-label','App');
n.innerHTML=T.map(([k,l,h])=>`<a href="${h}"${k===lit?' class="on"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>${l}</a>`).join('');
document.body.appendChild(n);
}
