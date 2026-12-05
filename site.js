(() => {
 const button=document.querySelector('[data-theme-toggle]');
 const icon=document.querySelector('[data-theme-icon]');
 const label=document.querySelector('[data-theme-label]');
 const year=document.querySelector('.year');
 if(year)year.textContent=new Date().getFullYear();
 function setTheme(theme,save){
  document.documentElement.dataset.theme=theme;
  const dark=theme==='dark';
  if(icon)icon.textContent=dark?'☀':'☾';
  if(label)label.textContent=dark?'Light':'Dark';
  if(button){button.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');button.setAttribute('aria-pressed',String(dark));}
  if(save){try{localStorage.setItem('rk-theme',theme)}catch(e){}}
 }
 setTheme(document.documentElement.dataset.theme==='dark'?'dark':'light',false);
 if(button)button.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true));
})();