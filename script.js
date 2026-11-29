document.getElementById("ano").textContent=new Date().getFullYear();const toggle=document.querySelector(".nav-toggle"),nav=document.querySelector(".primary-nav");if(toggle&&nav){let e=e=>{nav.classList.toggle("open",e),toggle.setAttribute("aria-expanded",String(e)),toggle.setAttribute("aria-label",e?"Fechar menu":"Abrir menu"),document.body.classList.toggle("menu-open",e)};toggle.addEventListener("click",()=>{e("true"!==toggle.getAttribute("aria-expanded"))}),nav.querySelectorAll("a").forEach(t=>{t.addEventListener("click",()=>e(!1))}),document.addEventListener("keydown",t=>{"Escape"===t.key&&e(!1)}),window.addEventListener("resize",()=>{window.innerWidth>960&&e(!1)})}const form=document.getElementById("form-contato");if(form){let t=document.getElementById("form-erro");form.addEventListener("submit",e=>{e.preventDefault();let n=form.nome.value.trim(),o=form.tipo.value,r=form.mensagem.value.trim();if(!n||!r){t.hidden=!1,(n?form.mensagem:form.nome).focus();return}t.hidden=!0;let a=`Ol\xe1 Jefferson, vim pelo seu site.

Nome: ${n}
Tipo de projeto: ${o}

${r}`;window.open(`https://wa.me/5561993385041?text=${encodeURIComponent(a)}`,"_blank","noopener")})}
