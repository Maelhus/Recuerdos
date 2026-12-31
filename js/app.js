const $=i=>document.getElementById(i);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
["para","de","frase"].forEach(k=>$(k).textContent=D[k]);
for(let i=0;i<14;i++){const p=el(i<9?"i":"b");p.style.cssText=i<9?`left:${8+(i%3)*50+(i%2)*14}px;bottom:${12+Math.floor(i/3)*32}px;rotate:${(i*47)%50-25}deg`:`left:${20+(i*53)%160}px;top:${40+(i*71)%140}px;animation-delay:${-i}s`;$("vidrio").append(p)}
$("frasco").onclick=()=>{document.body.classList.add("abierto");$("ayuda").textContent="Desliza hacia abajo"};
for(const k of ["cancion","voz"]){if(D[k]){const a=el("audio");a.controls=true;a.src=D[k];a.onerror=()=>a.replaceWith(el("p","papel","Falta el archivo "+D[k]));$(k).append(a)}else $(k).append(el("p","papel",k=="voz"?"Aquí irá tu audio":"Aquí irá su canción"))}
D.fotos.forEach(([src,t],i)=>{const b=el("button","nota","Ábreme "+(i+1));b.onclick=()=>{b.textContent="";b.classList.add("v");let m;if(src){m=el("div");const g=el("img");g.src=src;g.alt=t;g.onerror=()=>m.replaceChildren("📷");m.style.overflow="hidden";m.append(g)}else m=el("div",null,"📷");b.append(m,el("span",null,t))};$("notas").append(b)});
D.carta.forEach(t=>$("carta").append(el("p",null,t)));
$("dias").textContent=Math.max(0,Math.floor((Date.now()-new Date(D.inicio+"T00:00"))/864e5));
D.linea.forEach(([f,t])=>{const l=el("li",null,t);l.prepend(el("small",null,f));$("linea").append(l)});
$("ruta").setAttribute("d","M"+D.lugares.map(l=>l[0]+" "+l[1]).join(" L"));
D.lugares.forEach(([x,y,t],i)=>{const b=el("button","pin",i+1);b.style.cssText=`left:${x}%;top:${y}%`;b.onclick=()=>$("lugar").textContent=t;$("mapa").append(b)});
function pregunta(n){const j=$("juego");j.textContent="";
 if(n==D.preguntas.length){j.append(el("p",null,"Ganaste tu sorpresa 💌"),el("h2",null,D.vale));return}
 const [q,o,c]=D.preguntas[n],av=el("p");j.append(el("h2",null,q));
 o.forEach((t,i)=>{const b=el("button","op",t);b.onclick=()=>{if(i==c){b.classList.add("ok");j.querySelectorAll(".op").forEach(x=>x.disabled=true);setTimeout(()=>pregunta(n+1),600)}else av.textContent="Casi… piensa un poquito más."};j.append(b)});
 j.append(av)}
$("empezar").onclick=()=>pregunta(0);
