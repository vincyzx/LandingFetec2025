    const qs=(s,el=document)=>el.querySelector(s),qsa=(s,el=document)=>[...el.querySelectorAll(s)];
    const themeBtn=qs('#theme-toggle');const root=document.documentElement;
    const setIcon=()=>{themeBtn.innerHTML=(root.getAttribute('data-theme')||'').toLowerCase()==='dark'
      ? '<i class="fa-solid fa-moon"></i>':'<i class="fa-solid fa-sun"></i>'};
    const saved=localStorage.getItem('theme');
    if(saved==='light'||saved==='dark'){root.setAttribute('data-theme',saved)}
    else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){root.setAttribute('data-theme','dark')}
    else{root.setAttribute('data-theme','light')}
    setIcon();
    themeBtn.addEventListener('click',()=>{const next=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',next);localStorage.setItem('theme',next);setIcon()});
    const menuBtn=qs('#menu-toggle');const navList=qs('header .nav ul');
    if(menuBtn){menuBtn.addEventListener('click',()=>{const isOpen=navList.style.display==='flex';navList.style.display=isOpen?'none':'flex'})}
    qsa('header .nav a').forEach(a=>a.addEventListener('click',()=>{if(window.innerWidth<640) navList.style.display='none'}));
    const form=qs('#formInterest'),okMsg=qs('#okMsg');
    form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());
      if(!data.nome||!data.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return alert('Preencha nome e um e-mail válido.');
      const list=JSON.parse(localStorage.getItem('fetec2025_leads')||'[]');list.push({...data,ts:Date.now()});
      localStorage.setItem('fetec2025_leads',JSON.stringify(list));
      okMsg.style.display='block';form.reset();window.scrollTo({top:okMsg.getBoundingClientRect().top+window.scrollY-120,behavior:'smooth'})});