(function(){var k="tema",r=document.documentElement,s=localStorage.getItem(k);
r.dataset.theme=s||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
addEventListener("DOMContentLoaded",function(){var b=document.getElementById("tema");if(!b)return;
var f=function(){b.textContent=r.dataset.theme==="dark"?"Tema claro":"Tema escuro"};f();
b.onclick=function(){r.dataset.theme=r.dataset.theme==="dark"?"light":"dark";localStorage.setItem(k,r.dataset.theme);f()}})})();
