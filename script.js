const WA="212775697506"; // numéro WhatsApp des commandes
const C={variateurs:["Variateurs de vitesse","Pilotez vos moteurs"],mesure:["Centrales de mesure","Suivez votre énergie"],disjoncteurs:["Disjoncteurs","Protégez vos installations"],automates:["Automates","Automatisez simplement"]};
// id, catégorie, nom, image, description, caractéristiques, prix (0 = sur demande), meilleure vente
const P=[
["atv312","variateurs","Schneider Altivar ATV312H037N4","images/variateur-atv312.jpg","Variateur de vitesse pour moteur asynchrone triphasé.",{Référence:"ATV312H037N4",Puissance:"0,37 kW (0,5 HP)",Alimentation:"380 à 500 V triphasé"},0,1],
["pm5331","mesure","PowerLogic PM5331","images/centrale-pm5331.jpg","Centrale de mesure pour le suivi détaillé d’une installation électrique.",{Référence:"METSEPM5331","Alimentation CA":"100 à 415 V, 50/60 Hz","Alimentation CC":"125 à 250 V"},0,1],
["pm2220","mesure","EasyLogic PM2220","images/centrale-pm2220.jpg","Centrale de mesure compacte pour tableau électrique.",{Référence:"METSEPM2220","Alimentation CA":"44 à 277 V, 50/60 Hz","Alimentation CC":"44 à 277 V"},0,1],
["nsx100","disjoncteurs","ComPacT NSX100H","images/disjoncteur-nsx100h.jpg","Bloc de coupure pour disjoncteur boîtier moulé. Déclencheur à préciser à la commande.",{Référence:"C10H3",Calibre:"100 A",Pôles:"3P","Pouvoir de coupure":"70 kA"},0,1],
["logo","automates","Module logique Siemens LOGO!","images/siemens-logo.jpg","Petit automate avec écran pour l’éclairage, le pompage et les machines simples.",{Marque:"Siemens",Gamme:"LOGO!",Version:"À confirmer à la commande"},0,1]];
Object.assign(C,{contacteurs:["Contacteurs et relais","Commandez vos moteurs"],boutons:["Boutons et signalisation","Équipez vos armoires"]});
const NP="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><path d="M215 60l-70 100h48l-10 80 72-105h-50z" fill="#0a1f44"/><text x="200" y="280" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#0a1f44">Photo à venir</text></svg>');
P.push(
["lc1d09","contacteurs","Contacteur TeSys D LC1D09M7",NP,"Contacteur tripolaire pour la commande de moteurs.",{Référence:"LC1D09M7",Calibre:"9 A",Bobine:"220 V CA"},0,0],
["lrd10","contacteurs","Relais thermique TeSys LRD10",NP,"Protection des moteurs contre les surcharges.",{Référence:"LRD10",Réglage:"4 à 6 A"},0,0],
["ic60","disjoncteurs","Disjoncteur Acti9 iC60N 2P C16",NP,"Disjoncteur modulaire pour tableau électrique.",{Référence:"A9F74216",Calibre:"16 A",Courbe:"C",Pôles:"2P"},0,0],
["atv12","variateurs","Variateur Altivar ATV12H075M2",NP,"Variateur compact pour petits moteurs.",{Référence:"ATV12H075M2",Puissance:"0,75 kW",Alimentation:"200 à 240 V monophasé"},0,0],
["xb5","boutons","Bouton-poussoir Harmony XB5AA31",NP,"Bouton-poussoir vert pour armoire de commande.",{Référence:"XB5AA31",Diamètre:"22 mm",Contact:"1 NO"},0,0]);
const $=s=>document.querySelector(s),price=p=>p[6]?p[6]+" DH":"Prix sur demande",find=i=>P.find(p=>p[0]==i);
let cart={};try{cart=JSON.parse(localStorage.vm||"{}")}catch(e){}
const wa=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
const card=(p,i)=>`<article class="card" style="animation-delay:${i*90}ms"><a href="#p-${p[0]}"><img src="${p[3]}" alt="${p[2]}"></a><div><a href="#p-${p[0]}"><h3>${p[2]}</h3></a><small>${price(p)}</small><button data-add="${p[0]}">Ajouter au panier</button></div></article>`;
const grid=l=>`<div class="grid">${l.map(card).join("")}</div>`;
function route(){const h=location.hash.slice(1),a=$("#app");let o;
if(h.startsWith("p-")&&(o=find(h.slice(2)))){a.innerHTML=`<p><a href="#home">Accueil</a> / <a href="#c-${o[1]}">${C[o[1]][0]}</a></p><div class="prod"><div class="photo"><img src="${o[3]}" alt="${o[2]}"></div><div><h1>${o[2]}</h1><p>${o[4]}</p><table>${Object.entries(o[5]).map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table><h3>${price(o)}</h3><p><small>État et disponibilité confirmés sur WhatsApp.</small></p><br><div class="row"><button data-add="${o[0]}">Ajouter au panier</button><a class="btn wa" target="_blank" rel="noopener" href="${wa("Bonjour, je veux commander : "+o[2])}">Commander sur WhatsApp</a></div></div></div><h2>Vous aimerez aussi</h2>${grid(P.filter(p=>p!=o).slice(0,3))}`}
else if(C[h.slice(2)]&&h.startsWith("c-")){const k=h.slice(2);a.innerHTML=`<p><a href="#home">Accueil</a></p><h2>${C[k][0]}</h2>${grid(P.filter(p=>p[1]==k))}`}
else a.innerHTML=`<section class="hero"><svg class="wires" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true"><path stroke="#ffc400" d="M600 40H420L360 100V300"/><path stroke="#4d86ff" d="M600 100H470L420 150V300" style="animation-delay:-.9s"/><path stroke="#25d366" d="M600 170H540L480 230V300" style="animation-delay:-1.7s"/></svg><h1>Le courant passe, la commande aussi</h1><p>Variateurs, centrales de mesure, disjoncteurs et automates. Commandez en quelques secondes sur WhatsApp.</p><a class="btn" href="#c-variateurs" style="position:relative">Voir les produits</a></section><h2>Catégories</h2><div class="grid cats slide">${Object.entries(C).map(([k,v])=>`<a href="#c-${k}"><img src="${P.find(p=>p[1]==k)[3]}" alt=""><h3>${v[0]}</h3><small>${v[1]}</small></a>`).join("")}</div><h2>Meilleures ventes</h2>${grid(P.filter(p=>p[7])).replace('"grid"','"grid slide"')}`;
a.style.animation="none";a.offsetWidth;a.style.animation="";scrollTo(0,0)}
function msg(){const n=$("#n").value,v=$("#v").value;return"Bonjour, je confirme ma commande :\n"+Object.entries(cart).map(([i,q])=>`• ${q} × ${find(i)[2]} (${price(find(i))})`).join("\n")+(n?"\nNom : "+n:"")+(v?"\nVille : "+v:"")}
function draw(){const e=Object.entries(cart).filter(([i])=>find(i));$("#cb").textContent=`Panier (${e.reduce((s,x)=>s+x[1],0)})`;try{localStorage.vm=JSON.stringify(cart)}catch(x){}
const n=$("#n")?.value||"",v=$("#v")?.value||"";
$("#cart").innerHTML=`<div class="line"><h3>Votre panier</h3><button data-close>Fermer</button></div>`+(e.length?e.map(([i,q])=>`<div class="line"><span>${find(i)[2]}</span><span class="row" style="flex-wrap:nowrap;align-items:center"><button data-q="${i}" data-d="-1" aria-label="Moins">−</button>${q}<button data-q="${i}" data-d="1" aria-label="Plus">+</button></span></div>`).join("")+`<input id="n" placeholder="Votre nom" aria-label="Nom"><input id="v" placeholder="Votre ville" aria-label="Ville"><a id="send" class="btn wa" style="width:100%" target="_blank" rel="noopener">Confirmer sur WhatsApp</a>`:`<p><br>Votre panier est vide. Ajoutez un produit pour commander.</p>`);
if(e.length){$("#n").value=n;$("#v").value=v;const u=()=>$("#send").href=wa(msg());$("#n").oninput=$("#v").oninput=u;u()}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
if(b.id=="cb")$("#cart").classList.add("on");if("close" in d)$("#cart").classList.remove("on");
if(d.add){cart[d.add]=(cart[d.add]||0)+1;draw();$("#toast").classList.add("on");setTimeout(()=>$("#toast").classList.remove("on"),1600);const c=$("#cb");c.classList.remove("bump");c.offsetWidth;c.classList.add("bump")}
if(d.q){cart[d.q]+=+d.d;if(cart[d.q]<1)delete cart[d.q];draw()}});
addEventListener("hashchange",route);route();draw();

// défilement automatique, en pause au survol ou au toucher
let hold=0;
["pointerdown","pointermove","touchstart","wheel","focusin"].forEach(t=>addEventListener(t,e=>{if(e.target.closest&&e.target.closest(".slide"))hold=Date.now()+5000},{passive:true}));
setInterval(()=>{if(Date.now()<hold||matchMedia("(prefers-reduced-motion:reduce)").matches)return;document.querySelectorAll(".slide").forEach(s=>{const end=s.scrollLeft+s.clientWidth>=s.scrollWidth-5;s.scrollTo({left:end?0:s.scrollLeft+s.firstElementChild.offsetWidth+16,behavior:"smooth"})})},2500);
