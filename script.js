const WA="212669428312"; // numéro WhatsApp des commandes
const C={variateurs:["Variateurs et démarreurs","Pilotez vos moteurs"],mesure:["Centrales de mesure","Suivez votre énergie"],disjoncteurs:["Disjoncteurs et sectionneurs","Protégez vos installations"],automates:["Automates et modules","Automatisez simplement"],contacteurs:["Contacteurs et relais","Commandez vos moteurs"],boutons:["Boutons et signalisation","Équipez vos armoires"],capteurs:["Capteurs et détecteurs","Détectez avec précision"],alim:["Alimentations et transformateurs","Alimentez vos équipements"],moteurs:["Moteurs et fluides","Moteurs, vannes et pressostats"],cablage:["Câblage","Raccordez proprement"],cables:["Câbles et fils","Alimentez et raccordez"]};
const D={variateurs:"Variateur ou démarreur pour moteur électrique.",mesure:"Appareil de mesure pour suivre une installation électrique.",disjoncteurs:"Protection et coupure pour tableau électrique.",automates:"Automate ou module d’extension pour l’automatisation.",contacteurs:"Commande, protection et contrôle des moteurs et circuits.",boutons:"Commande et signalisation pour armoire électrique.",capteurs:"Détection de position, de présence ou de fin de course.",alim:"Alimentation et mesure pour vos équipements.",moteurs:"Moteurs et composants de commande de fluides.",cablage:"Accessoire de câblage et de raccordement.",cables:"Câble ou fil électrique pour installations et armoires."};
// id (= nom de l’image dans /images), catégorie, nom, caractéristiques, meilleure vente, description (facultatif). Prix : 0 = sur demande
const R=[
["atv312","variateurs","Schneider Altivar ATV312H037N4","Référence:ATV312H037N4|Puissance:0,37 kW (0,5 HP)|Alimentation:380 à 500 V triphasé",1,"Variateur de vitesse pour moteur asynchrone triphasé."],
["pm5331","mesure","PowerLogic PM5331","Référence:METSEPM5331|Alimentation CA:100 à 415 V, 50/60 Hz|Alimentation CC:125 à 250 V",1,"Centrale de mesure pour le suivi détaillé d’une installation électrique."],
["pm2220","mesure","EasyLogic PM2220","Référence:METSEPM2220|Alimentation CA:44 à 277 V, 50/60 Hz|Alimentation CC:44 à 277 V|Communication:RS485",1,"Centrale de mesure compacte pour tableau électrique."],
["nsx100","disjoncteurs","ComPacT NSX100H","Référence:C10H3|Calibre:100 A|Pôles:3P|Pouvoir de coupure:70 kA",1,"Bloc de coupure pour disjoncteur boîtier moulé. Déclencheur à préciser à la commande."],
["logo","automates","Module logique Siemens LOGO!","Marque:Siemens|Gamme:LOGO!|Alimentation:115 à 240 V CA/CC|Sorties:4 relais 10 A",1,"Petit automate avec écran pour l’éclairage, le pompage et les machines simples."],
["lc1d09","contacteurs","Contacteur TeSys D LC1D09M7","Référence:LC1D09M7|Calibre:9 A|Pôles:3P|Bobine:220 V CA"],
["lc1d09b7","contacteurs","Contacteur TeSys D LC1D09B7","Référence:LC1D09B7|Calibre:9 A|Pôles:3P|Bobine:24 V CA"],
["lrd10","contacteurs","Relais thermique TeSys LRD10L","Référence:LRD10L|Réglage:4 à 6 A",0,"Protection des moteurs contre les surcharges."],
["lrd16","contacteurs","Relais thermique TeSys LRD (noir)","Gamme:TeSys LRD|Référence:À confirmer",0,"Protection des moteurs contre les surcharges."],
["lrd3","contacteurs","Relais thermique TeSys LRD (clair)","Gamme:TeSys LRD|Référence:À confirmer",0,"Protection des moteurs contre les surcharges."],
["rtx40","contacteurs","Relais thermique Legrand RTX40","Marque:Legrand|Modèle:RTX40"],
["d-lrth","contacteurs","Relais thermique","Réglage:0,1 A à 630 A"],
["sth","contacteurs","Relais thermique Siemens","Marque:Siemens|Réglage:0,1 A à 630 A"],
["d-tesys","contacteurs","Contacteur TeSys","Calibre:9 A à 630 A|Tension:230/400 V"],
["s3rt","contacteurs","Contacteur Siemens 3RT","Marque:Siemens|Calibre:9 A à 630 A"],
["abbk","contacteurs","Contacteur ABB","Marque:ABB|Calibre:9 A à 630 A"],
["contacteur","contacteurs","Contacteur tripolaire","Pôles:3P"],
["d-aux","contacteurs","Contacteur auxiliaire","Usage:Circuits de commande"],
["blocaux","contacteurs","Bloc de contacts auxiliaires","Usage:Se monte sur contacteur"],
["cad32bl","contacteurs","Relais de contrôle TeSys CAD32BL","Référence:CAD32BL|Bobine:24 V CC"],
["d-rel","contacteurs","Relais électromagnétique","Type:Enfichable"],
["rxm","contacteurs","Relais enfichable RXM","Gamme:RXM"],
["rpm","contacteurs","Relais de puissance enfichable","Type:Enfichable"],
["d-tempo","contacteurs","Relais temporisé","Plage:0,1 s à 999 h"],
["rcp","contacteurs","Relais de contrôle de phase","Tension:208 à 480 V"],
["pmr","contacteurs","Relais de contrôle de phase PMR","Gamme:PMR|Phases:L1, L2, L3"],
["rm22","contacteurs","Relais de contrôle triphasé modulaire","Phases:L1, L2, L3|Montage:Rail DIN"],
["atv12","variateurs","Variateur Altivar ATV12H075M2","Référence:ATV12H075M2|Puissance:0,75 kW|Alimentation:200 à 240 V monophasé",0,"Variateur compact pour petits moteurs."],
["atv320","variateurs","Variateur Altivar 320 ATV320U40M3C","Référence:ATV320U40M3C|Puissance:4 kW|Alimentation:200 à 240 V triphasé"],
["d-atv","variateurs","Variateur Altivar","Puissance:0,75 kW à 315 kW"],
["abbvar","variateurs","Variateur de vitesse ABB","Marque:ABB|Puissance:0,75 kW à 630 kW"],
["vsd","variateurs","Variateur de vitesse","Usage:Moteurs triphasés"],
["a1","variateurs","Variateur Altivar 61 ATV61HU40N4","Référence:ATV61HU40N4|Puissance:4 kW (5 HP)|Alimentation:380 à 480 V"],
["a2","variateurs","Variateur Altivar 61, 2,2 kW","Gamme:Altivar 61|Puissance:2,2 kW (3 HP)|Alimentation:380 à 480 V"],
["a6","variateurs","Variateur Altivar 61, 2,2 kW (clavier rouge)","Gamme:Altivar 61|Puissance:2,2 kW (3 HP)|Alimentation:380 à 480 V"],
["a3","variateurs","Variateur Altivar 61 forte puissance (noir)","Gamme:Altivar 61|Référence:À confirmer"],
["a4","variateurs","Variateur Altivar 61 forte puissance (gris)","Gamme:Altivar 61|Référence:À confirmer"],
["a5","variateurs","Variateur Altivar 61 grand format","Gamme:Altivar 61|Référence:À confirmer"],
["a7","variateurs","Variateur Altivar 61 IP54 avec sectionneur","Gamme:Altivar 61|Protection:IP54|Sectionneur:Intégré"],
["a8","variateurs","Variateur Altivar 61 IP54","Gamme:Altivar 61|Protection:IP54"],
["altgam","variateurs","Gamme de variateurs Altivar forte puissance","Gamme:Altivar|Référence:À confirmer"],
["armoire","variateurs","Armoire de variateurs","Usage:Grandes puissances|Référence:À confirmer"],
["soft","variateurs","Démarreur progressif","Usage:Démarrage doux des moteurs"],
["ats","variateurs","Démarreur progressif Altistart","Gamme:Altistart"],
["abbats","variateurs","Démarreur progressif ABB","Marque:ABB|Puissance:7,5 kW à 450 kW"],
["ic60","disjoncteurs","Disjoncteur Acti9 iC60N 2P C16","Référence:A9F74216|Calibre:16 A|Courbe:C|Pôles:2P",0,"Disjoncteur modulaire pour tableau électrique."],
["ic60l","disjoncteurs","Disjoncteur Acti9 iC60L 1P 16 A","Référence:A9F94116|Calibre:16 A|Pôles:1P|Tension:230 V CA",0,"Disjoncteur modulaire pour tableau électrique."],
["d-mod","disjoncteurs","Disjoncteur modulaire","Calibre:1 A à 63 A|Tension:230/400 V"],
["abbdj","disjoncteurs","Disjoncteur ABB","Marque:ABB|Calibre:1 A à 125 A|Tension:230/400 V"],
["d-moule","disjoncteurs","Disjoncteur moulé","Calibre:6 A à 630 A|Tension:400 V"],
["d-diff","disjoncteurs","Disjoncteur différentiel 30 mA","Sensibilité:30 mA"],
["gv2p06","disjoncteurs","Disjoncteur moteur TeSys GV2P06","Référence:GV2P06|Réglage:1 à 1,6 A"],
["d-gv","disjoncteurs","Disjoncteur moteur (Schneider)","Usage:Protection moteur"],
["gvgen","disjoncteurs","Disjoncteur moteur","Usage:Protection moteur"],
["ins400","disjoncteurs","Interrupteur-sectionneur ComPacT INS400 4P","Gamme:ComPacT INS400|Calibre:400 A|Pôles:4P"],
["d-sect","disjoncteurs","Interrupteur sectionneur","Usage:Coupure en charge"],
["xb5","boutons","Bouton-poussoir Harmony XB5AA31","Référence:XB5AA31|Diamètre:22 mm|Contact:1 NO",0,"Bouton-poussoir vert pour armoire de commande."],
["d-bp","boutons","Bouton-poussoir Ø22 mm","Diamètre:22 mm"],
["bp2","boutons","Bouton-poussoir double 1NO/1NC","Contacts:1 NO / 1 NC"],
["sel","boutons","Sélecteur 2 / 3 positions","Positions:2 ou 3"],
["xb5v","boutons","Voyant lumineux vert Harmony XB5","Gamme:Harmony XB5|Couleur:Vert|Tension:230 à 240 V CA"],
["d-voy","boutons","Voyant Ø22 mm","Diamètre:22 mm"],
["feu","boutons","Colonne lumineuse de signalisation","Tension:12 à 230 V CA/CC"],
["xs618","capteurs","Capteur inductif XS618B1NAL2","Référence:XS618B1NAL2|Alimentation:12 à 48 V CC"],
["d-xs","capteurs","Capteur inductif","Alimentation:10 à 30 V CC"],
["sick","capteurs","Détecteur photoélectrique SICK","Marque:SICK|Alimentation:10 à 30 V CC"],
["tele","capteurs","Détecteur de proximité Telemecanique","Alimentation:10 à 36 V CC"],
["d-fdc","capteurs","Interrupteur de fin de course","Usage:Détection de position"],
["fdc","capteurs","Interrupteur de fin de course à galet","Tête:Levier à galet"],
["m221","automates","Automate Modicon M221 TM221CE24R","Référence:TM221CE24R|Alimentation:24 V CC"],
["tm3ai4","automates","Module d’entrées analogiques Modicon TM3","Référence:TM3AI4G|Entrées:4 analogiques"],
["tm3tm3","automates","Module analogique de température Modicon TM3","Référence:TM3TM3|Alimentation:24 V CC"],
["d-s7","automates","Automate Siemens S7-1200 / S7-1500","Marque:Siemens|Gamme:S7-1200 / S7-1500"],
["api","automates","Automate programmable (API)","Usage:Automatisation industrielle"],
["d-tc","mesure","Transformateur de courant","Usage:Mesure du courant"],
["d-alim","alim","Alimentation 24 V CC","Sortie:24 V CC"],
["d-moteur","moteurs","Moteur électrique Siemens","Marque:Siemens"],
["ev","moteurs","Électrovanne en laiton","Corps:Laiton"],
["d-presso","moteurs","Pressostat Danfoss","Marque:Danfoss"],
["pe","cablage","Presse-étoupe","Taille:M12 à M63"],
["chemin","cablage","Chemin de câbles","Dimensions:Toutes dimensions"],
["c3","cables","Câble de puissance cuivre 5 conducteurs","Âme:Cuivre|Conducteurs:5|Section:À confirmer"],
["c1","cables","Câble blindé cuivre multiconducteur","Âme:Cuivre|Blindage:Tresse métallique|Section:À confirmer"],
["c2","cables","Câble armé 4 conducteurs aluminium","Âme:Aluminium|Conducteurs:4|Section:À confirmer"],
["c6","cables","Câbles souples en caoutchouc","Âme:Cuivre|Gaine:Caoutchouc|Section:À confirmer"],
["c4","cables","Fils électriques en couronnes","Âme:Cuivre|Sections:1,5 / 2,5 / 4 / 6 / 10 mm²|Couleurs:Rouge, bleu, jaune, vert, jaune/vert"],
["c5","cables","Fils rigides et souples en couronnes","Âme:Cuivre|Types:Rigide et souple|Couleurs:Rouge, bleu, jaune, vert, jaune/vert, noir"],
["accessoire","cablage","Accessoire rouge avec câble","Désignation:À confirmer"]];
// [id, catégorie, nom, image, description, caractéristiques, prix, meilleure vente]
const P=R.map(r=>[r[0],r[1],r[2],"images/"+r[0]+".jpg",r[5]||D[r[1]],Object.fromEntries(r[3].split("|").map(x=>x.split(":"))),0,r[4]||0]);
const NP="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#fff"/><path d="M215 60l-70 100h48l-10 80 72-105h-50z" fill="#0a1f44"/><text x="200" y="280" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#0a1f44">Photo à venir</text></svg>');
const img=(p,a)=>`<img src="${window.IMG&&IMG[p[0]]||p[3]}" alt="${a??p[2]}" loading="lazy" onerror="this.onerror=null;this.src=NP">`;
const $=s=>document.querySelector(s),price=p=>p[6]?p[6]+" DH":"Prix sur demande",find=i=>P.find(p=>p[0]==i);
let cart={};try{cart=JSON.parse(localStorage.vm||"{}")}catch(e){}
const wa=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
const card=(p,i)=>`<article class="card" style="animation-delay:${Math.min(i,8)*60}ms"><a href="#p-${p[0]}" class="shot">${img(p)}</a><div><a href="#p-${p[0]}"><h3>${p[2]}</h3></a><small>${price(p)}</small><button data-add="${p[0]}">Ajouter au panier</button></div></article>`;
const grid=l=>`<div class="grid">${l.map(card).join("")}</div>`;
const catImg=k=>P.find(p=>p[1]==k&&p[0]!="atv12");
function route(){const h=location.hash.slice(1),a=$("#app");let o;
if(h.startsWith("p-")&&(o=find(h.slice(2)))){a.innerHTML=`<p><a href="#home">Accueil</a> / <a href="#c-${o[1]}">${C[o[1]][0]}</a></p><div class="prod"><div class="photo">${img(o)}</div><div><h1>${o[2]}</h1><p>${o[4]}</p><table>${Object.entries(o[5]).map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table><h3>${price(o)}</h3><p><small>État et disponibilité confirmés sur WhatsApp.</small></p><br><div class="row"><button data-add="${o[0]}">Ajouter au panier</button><a class="btn wa" target="_blank" rel="noopener" href="${wa("Bonjour, je veux commander : "+o[2])}">Commander sur WhatsApp</a><a class="btn call" href="tel:+212669428312">Appeler</a></div></div></div><h2>Vous aimerez aussi</h2>${grid(P.filter(p=>p!=o&&p[1]==o[1]).slice(0,4))}`}
else if(h.startsWith("c-")&&Object.hasOwn(C,h.slice(2))){const k=h.slice(2);a.innerHTML=`<p><a href="#home">Accueil</a></p><h2>${C[k][0]}</h2>${grid(P.filter(p=>p[1]==k))}`}
else a.innerHTML=`<section class="hero" data-b="1">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<img class="hs${n==1?" on b":""}" src="${window.IMG&&IMG["h"+n]||"images/h"+n+".jpg"}" alt="">`).join("")}<div class="shade"></div><div class="ov"><h1>Le courant passe, la commande aussi</h1><p>Variateurs, centrales de mesure, disjoncteurs, automates et bien plus. Commandez en quelques secondes sur WhatsApp.</p><a class="btn" href="#c-variateurs">Voir les produits</a></div></section><div class="trust"><span>Marques officielles</span><span>Livraison rapide</span><span>Commande sur WhatsApp</span></div><h2>Catégories</h2><div class="grid cats slide">${Object.entries(C).map(([k,v])=>`<a href="#c-${k}" class="shot">${img(catImg(k),"")}<h3>${v[0]}</h3><small>${v[1]}</small></a>`).join("")}</div><h2>Meilleures ventes</h2>${grid(P.filter(p=>p[7])).replace('"grid"','"grid slide"')}<h2>Tout le catalogue (${P.length} produits)</h2><input id="q" type="search" placeholder="Rechercher un produit ou une référence" aria-label="Rechercher"><div id="all">${grid(P)}</div>`;
a.style.animation="none";a.offsetWidth;a.style.animation="";scrollTo(0,0)}
function msg(){const n=$("#n").value,v=$("#v").value;return"Bonjour, je confirme ma commande :\n"+Object.entries(cart).filter(([i])=>find(i)).map(([i,q])=>`• ${q} × ${find(i)[2]} (${price(find(i))})`).join("\n")+(n?"\nNom : "+n:"")+(v?"\nVille : "+v:"")}
function draw(){const e=Object.entries(cart).filter(([i])=>find(i));$("#cb").textContent=`Panier (${e.reduce((s,x)=>s+x[1],0)})`;try{localStorage.vm=JSON.stringify(cart)}catch(x){}
const n=$("#n")?.value||"",v=$("#v")?.value||"";
$("#cart").innerHTML=`<div class="line"><h3>Votre panier</h3><button data-close>Fermer</button></div>`+(e.length?e.map(([i,q])=>`<div class="line"><span>${find(i)[2]}</span><span class="row" style="flex-wrap:nowrap;align-items:center"><button data-q="${i}" data-d="-1" aria-label="Moins">−</button>${q}<button data-q="${i}" data-d="1" aria-label="Plus">+</button></span></div>`).join("")+`<input id="n" placeholder="Votre nom" aria-label="Nom"><input id="v" placeholder="Votre ville" aria-label="Ville"><a id="send" class="btn wa" style="width:100%" target="_blank" rel="noopener">Confirmer sur WhatsApp</a>`:`<p><br>Votre panier est vide. Ajoutez un produit pour commander.</p>`);
if(e.length){$("#n").value=n;$("#v").value=v;const u=()=>$("#send").href=wa(msg());$("#n").oninput=$("#v").oninput=u;u()}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
if(b.id=="cb")$("#cart").classList.add("on");if("close" in d)$("#cart").classList.remove("on");
if(d.add){cart[d.add]=(cart[d.add]||0)+1;draw();$("#toast").classList.add("on");setTimeout(()=>$("#toast").classList.remove("on"),1600);const c=$("#cb");c.classList.remove("bump");c.offsetWidth;c.classList.add("bump")}
if(d.q){cart[d.q]+=+d.d;if(cart[d.q]<1)delete cart[d.q];draw()}});
document.addEventListener("input",e=>{if(e.target.id!="q")return;const t=e.target.value.toLowerCase().trim(),l=P.filter(p=>(p[2]+" "+Object.values(p[5]).join(" ")).toLowerCase().includes(t));$("#all").innerHTML=l.length?grid(l):`<p>Aucun produit trouvé. Écrivez-nous sur WhatsApp, nous cherchons pour vous.</p>`});
addEventListener("hashchange",route);route();draw();

// défilement automatique, en pause au survol ou au toucher
let hold=0;
["pointerdown","pointermove","touchstart","wheel","focusin"].forEach(t=>addEventListener(t,e=>{if(e.target.closest&&e.target.closest(".slide"))hold=Date.now()+5000},{passive:true}));
setInterval(()=>{if(Date.now()<hold||matchMedia("(prefers-reduced-motion:reduce)").matches)return;document.querySelectorAll(".slide").forEach(s=>{const end=s.scrollLeft+s.clientWidth>=s.scrollWidth-5;s.scrollTo({left:end?0:s.scrollLeft+s.firstElementChild.offsetWidth+16,behavior:"smooth"})})},2500);

// diaporama de l’accueil
setInterval(()=>{const h=document.querySelector(".hero");if(!h||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const l=[...h.querySelectorAll(".hs")],i=l.findIndex(x=>x.classList.contains("on"));l[i].classList.remove("on");const n=l[(i+1)%l.length];n.classList.add("on");h.dataset.b=n.classList.contains("b")?1:0},4500);
