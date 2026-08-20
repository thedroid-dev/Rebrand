const endpoints=[
 {cat:"Descargas",name:"youtube",desc:"Obtén información y descarga contenido de YouTube.",url:"/api/youtube?url=..."},
 {cat:"Descargas",name:"tiktok",desc:"Procesa enlaces de TikTok sin complicaciones.",url:"/api/tiktok?url=..."},
 {cat:"Descargas",name:"spotify",desc:"Consulta y procesa contenido de Spotify.",url:"/api/spotify?url=..."},
 {cat:"Herramientas",name:"shorturl",desc:"Acorta URLs de forma rápida.",url:"/api/shorturl?url=..."},
 {cat:"Herramientas",name:"tts",desc:"Convierte texto a voz.",url:"/api/tts?text=..."},
 {cat:"Herramientas",name:"qr",desc:"Genera códigos QR desde texto o URLs.",url:"/api/qr?text=..."},
 {cat:"Búsqueda",name:"youtube-search",desc:"Busca vídeos y canales en YouTube.",url:"/api/youtube/search?q=..."},
 {cat:"Inteligencia",name:"chat",desc:"Endpoint de conversación para automatizaciones.",url:"/api/chat?q=..."},
 {cat:"Anime",name:"waifu",desc:"Obtén contenido aleatorio de anime.",url:"/api/waifu"}
];
function renderEndpoints(filter="all",query=""){
 const list=document.getElementById("endpoint-list"); if(!list)return;
 const q=query.toLowerCase();
 const data=endpoints.filter(e=>(filter==="all"||e.cat===filter)&&(e.name+" "+e.desc).toLowerCase().includes(q));
 document.getElementById("result-count").textContent=data.length;
 list.innerHTML=data.map(e=>`<article class="endpoint"><span class="method">GET</span><div><h3>${e.name}</h3><p>${e.desc}</p><code>${e.url}</code></div><button class="copy" data-copy="${e.url}">Copiar</button></article>`).join("")||'<div class="card"><h3>Sin resultados</h3><p>Prueba con otro término.</p></div>';
 document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{navigator.clipboard?.writeText(b.dataset.copy);b.textContent="Copiado";setTimeout(()=>b.textContent="Copiar",1200)});
}
let currentFilter="all";
document.querySelectorAll(".side-link").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".side-link").forEach(x=>x.classList.remove("active"));btn.classList.add("active");currentFilter=btn.dataset.filter;renderEndpoints(currentFilter,document.getElementById("search")?.value||"")}));
document.getElementById("search")?.addEventListener("input",e=>renderEndpoints(currentFilter,e.target.value));
renderEndpoints();
document.getElementById("googleBtn")?.addEventListener("click",()=>alert("Conecta aquí tu OAuth de Google. Esta versión de rebranding es frontend."));
