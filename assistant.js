/* Assistant du site Le Coup de Main.
   Il reconnaît les mots du visiteur et répond avec des textes écrits d'avance. Rien n'est envoyé sans l'accord du visiteur. */
(()=>{
if(window.__assistant)return;window.__assistant=1;
const R=window.REGLAGES_SITE||{},SITE=/lecoupdemain-services\.fr$/.test(location.hostname);
const L=(p,h='')=>SITE?'/'+p+h:(p||'index')+'.html'+h,TEL='06 46 66 42 22',AV='data:image/webp;base64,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';
const T=R.tarif||{zone1:50,zone2:60,heure:60,tva:.2},ttc=x=>String(Math.round(x*(1+T.tva)*100)/100).replace('.',',')+' €',P1=ttc(T.zone1+T.heure),P2=ttc(T.zone2+T.heure);
const VIE=`
#as-b{animation:as-entre .5s cubic-bezier(.3,1.5,.5,1) both}#as-b,#as-h{--t:48px}
.as-av{position:relative;display:block;flex:none;width:var(--t);height:var(--t);font-style:normal}.as-r{position:absolute;inset:0;border-radius:50%;overflow:hidden;background:#D3EADB}
.as-tete{position:absolute;inset:0;transform-origin:50% 92%}#as-b .as-av img,#as-h .as-av img{display:block;width:100%;height:100%;border-radius:0;background:none}.as-tete svg{position:absolute;inset:0;width:100%;height:100%}
.as-yeux{opacity:0;animation:as-cligne 4.6s 1.5s 14}
.as-main{position:absolute;left:-19px;bottom:-4px;width:29px;height:34px;transform:scale(0);transform-origin:60% 95%}.as-main svg{display:block;width:100%;height:100%;overflow:visible}
.as-salut .as-main{animation:as-main 3.2s ease-in-out both}.as-salut .as-tete{animation:as-penche 3.2s ease-in-out both}.as-parle .as-tete{animation:as-hoche .55s ease-in-out 3}
#as-b:hover .as-tete{transform:rotate(-6deg) scale(1.05);transition:transform .2s}
#as-u{position:fixed;right:22px;bottom:96px;z-index:19;display:flex;align-items:flex-start;max-width:270px;background:#fff;color:#14262C;border-radius:18px 18px 4px 18px;box-shadow:0 8px 28px rgba(16,40,47,.26);animation:as-entre .4s cubic-bezier(.3,1.4,.5,1) both;transform-origin:100% 100%}#as-u[hidden]{display:none}
#as-u button{color:inherit;text-align:left}#as-u .as-dit{padding:13px 4px 14px 17px;font-size:16.5px;line-height:1.35}#as-u b{display:block;font-weight:700}#as-u .as-non{flex:none;width:44px;height:44px;font-size:22px;line-height:1;color:#52656C;text-align:center}
#as:not([hidden]){animation:as-ouvre .28s ease-out both;transform-origin:100% 100%}
#as-l .as-a{animation:as-monte .3s var(--d) ease-out both}#as-l p.as-e{position:relative;animation:as-texte .01s var(--d) both}#as-l p.as-e:before{content:"";position:absolute;left:15px;top:17px;width:8px;height:8px;border-radius:50%;background:#3B7764;box-shadow:13px 0 #3B7764,26px 0 #3B7764;animation:as-points .4s ease-in-out infinite alternate,as-fin .01s var(--d) both}
@keyframes as-entre{from{opacity:0;transform:translateY(14px) scale(.8)}}@keyframes as-ouvre{from{opacity:0;transform:translateY(20px) scale(.94)}}@keyframes as-monte{from{opacity:0;transform:translateY(8px)}}
@keyframes as-texte{from{color:transparent}}@keyframes as-fin{to{opacity:0;visibility:hidden}}@keyframes as-points{from{transform:translateY(2px)}to{transform:translateY(-3px)}}
@keyframes as-cligne{0%,3.5%,100%{opacity:0}.8%,2.6%{opacity:1}}
@keyframes as-main{0%{transform:scale(0) rotate(30deg)}12%{transform:scale(1) rotate(-16deg)}24%{transform:scale(1) rotate(18deg)}36%{transform:scale(1) rotate(-16deg)}48%{transform:scale(1) rotate(18deg)}60%{transform:scale(1) rotate(-16deg)}72%,86%{transform:scale(1) rotate(6deg)}100%{transform:scale(0) rotate(20deg)}}
@keyframes as-penche{0%,100%{transform:none}14%,80%{transform:rotate(7deg) translateY(-2%)}45%{transform:rotate(-4deg)}}@keyframes as-hoche{50%{transform:translateY(4%) rotate(2deg)}}
@media(max-width:900px){#as-b{--t:54px}#as-u{right:14px;bottom:calc(150px + env(safe-area-inset-bottom));max-width:250px}}
@media(prefers-reduced-motion:reduce){#as *,#as,#as-b,#as-b *,#as-u{animation:none!important}#as-l p.as-e:before{display:none}}
@media print{#as-u{display:none}}`;
const css=`#as-b{position:fixed;right:22px;bottom:22px;z-index:19;display:flex;align-items:center;gap:10px;padding:6px 20px 6px 6px;border-radius:40px;background:#33555F;color:#fff;font-weight:650;font-size:17px;box-shadow:0 6px 20px rgba(16,40,47,.28)}#as-b:hover{background:#274650}#as-b img,#as-h img{width:48px;height:48px;border-radius:50%;background:#D3EADB;flex:none}
#as{position:fixed;right:22px;bottom:22px;z-index:40;width:390px;height:min(620px,calc(100vh - 44px));display:flex;flex-direction:column;background:#FAF6EC;border-radius:22px;overflow:hidden;box-shadow:0 14px 50px rgba(16,40,47,.35);font-size:16.5px;line-height:1.45}#as[hidden],#as-b[hidden]{display:none}
#as-h{display:flex;align-items:center;gap:12px;padding:10px 12px;background:#33555F;color:#fff}#as-h div{flex:1;line-height:1.25}#as-h b{display:block;font-size:17px}#as-h span{font-size:14px;color:#DCE8E6}#as-h button{width:44px;height:44px;border-radius:50%;font-size:26px;line-height:1;color:#fff}#as-h button:hover{background:#274650}
#as-l{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}#as-l p{max-width:88%;padding:10px 14px;border-radius:16px 16px 16px 4px;background:#fff;color:#14262C;margin:0;white-space:pre-line;overflow-wrap:anywhere}#as-l p.v{align-self:flex-end;background:#D3EADB;border-radius:16px 16px 4px 16px}#as-l p.al{background:#FFF2D0}#as-l p.as-n{font-size:14.5px;background:none;padding:0 4px;color:#52656C}
#as .ch{display:flex;flex-wrap:wrap;gap:8px}#as .ch button,#as .ch a{min-height:44px;padding:9px 15px;border-radius:24px;border:2px solid #33555F;background:#fff;color:#33555F;font-weight:650;font-size:16px;line-height:1.2;text-decoration:none;display:inline-flex;align-items:center;text-align:left}#as .ch button:hover,#as .ch a:hover{background:#33555F;color:#fff}#as .ch .f{background:#3B7764;border-color:#3B7764;color:#fff}#as .ch .s{border-color:transparent;background:none;text-decoration:underline;padding:9px 8px}
#as form{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;border-radius:0;border-top:1px solid #D3DDDE}#as input{flex:1;min-width:0;min-height:46px;border:1.5px solid #A9B8BB;border-radius:24px;padding:0 16px;font-size:16px;background:#fff}#as form button{min-height:46px;padding:0 17px;border-radius:24px;background:#3B7764;color:#fff;font-weight:650}
@media(max-width:900px){#as-b{right:14px;bottom:calc(76px + env(safe-area-inset-bottom));padding:5px}#as-b span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#as-b img{width:52px;height:52px}}
@media(max-width:900px){#barre.cache~#as-b{visibility:hidden}#as-l:focus{outline:none}}
@media(max-width:560px){#as{inset:auto 0 0;width:auto;height:min(640px,88vh);height:min(640px,88dvh);border-radius:22px 22px 0 0}}@media print{#as,#as-b{display:none}}`;
document.head.append(Object.assign(document.createElement('style'),{textContent:css+VIE}));
const el=(t,o={},...k)=>{const e=document.createElement(t);for(const a in o)a in e&&a!=='list'?e[a]=o[a]:e.setAttribute(a,o[a]);e.append(...k);return e};
const CALME=matchMedia('(prefers-reduced-motion:reduce)');
const img=()=>{const i=el('i',{className:'as-av','aria-hidden':'true'});i.innerHTML=`<i class="as-r"><i class="as-tete"><img src="${AV}" alt="" width="48" height="48"><svg viewBox="0 0 700 700"><g class="as-yeux"><path d="M216 352q44-22 88 0v34q-44 18-88 0zM382 356q44-22 88 0v34q-44 18-88 0z" fill="#E9AB83"/><path d="M220 378q40 20 80 0M386 382q40 20 80 0" fill="none" stroke="#5A3A2A" stroke-width="9" stroke-linecap="round"/></g></svg></i></i><i class="as-main"><svg viewBox="0 0 54 64"><g fill="#93613A" stroke="#4A2E1D" stroke-width="3" stroke-linejoin="round"><path d="M14 36 4 26c-3-4 3-9 7-6l8 8V10c0-5 7-5 7 0v12-17c0-5 7-5 7 0v17-13c0-5 7-5 7 0v15-7c0-5 7-5 7 0v21c0 10-6 16-15 16s-15-4-18-18z"/><path d="M20 50h23v11H20z" fill="#33555F"/></g></svg></i>`;return i};
// Chaque tour de réponse apparaît petit à petit : des points, puis le texte, puis les boutons
let rang=0,tour=0;
const anime=e=>{if(CALME.matches)return;if(!rang){const t=document.querySelector('#as-h .as-av');if(t){t.classList.remove('as-parle');void t.offsetWidth;t.classList.add('as-parle')}}
 e.style.setProperty('--d',(rang?.55+rang*.22:.6)+'s');e.classList.add('as-a');if(!rang&&e.tagName==='P')e.classList.replace('as-a','as-e');rang++;clearTimeout(tour);tour=setTimeout(()=>rang=0,0)};
const bt=el('button',{id:'as-b',type:'button','aria-haspopup':'dialog'},img(),el('span',{textContent:'Une question ?'}));
const log=el('div',{id:'as-l',role:'log',tabIndex:-1,'aria-live':'polite'}),champ=el('input',{type:'text','aria-label':'Votre réponse',placeholder:'Écrivez ici',maxLength:500,autocomplete:'off'}),f=el('form',{noValidate:true},champ,el('button',{type:'submit',textContent:'Envoyer'}));
const x=el('button',{type:'button','aria-label':'Fermer',textContent:'×'}),box=el('div',{id:'as',role:'dialog','aria-label':'Assistant du site',hidden:true},el('div',{id:'as-h'},img(),el('div',{},el('b',{textContent:'L’assistant de Julien'}),el('span',{textContent:'Réponses automatiques'})),x),log,f);
document.body.append(bt,box);
const GRAND=matchMedia('(min-width:901px) and (hover:hover)');let fin=0,d={},etape='',corrige=0,envoi=0;
const bas=e=>{const h=e&&e.offsetTop-log.offsetTop-12;log.scrollTop=h<log.scrollHeight-log.clientHeight?h:log.scrollHeight};
const dit=(t,c='')=>{const p=el('p',{textContent:t});if(c)p.className=c;log.append(p);if(c!=='v')anime(p);return p};
const choix=o=>{log.querySelectorAll('.ch').forEach(c=>c.remove());const c=el('div',{className:'ch'});o.forEach(([t,g,k])=>{const b=typeof g==='string'?el('a',{href:g,textContent:t}):el('button',{type:'button',textContent:t});if(k)b.className=k;if(typeof g!=='string')b.onclick=()=>{const p=dit(t,'v');g();fin?(fin=0,log.scrollTop=log.scrollHeight):bas(p);(GRAND.matches||['nom','famille','rue','tel','mail'].includes(etape)?champ:log).focus({preventScroll:true})};else if(/^https/.test(g)){b.target='_blank';b.rel='noopener'}c.append(b)});log.append(c);anime(c);return c};
const N=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[’']/g,' ').replace(/\s+/g,' ').trim();
const lien=(t,p,h)=>[t,L(p,h)];
// ---------- Son vocabulaire : objets, pannes, prénoms. C'est ici qu'on l'enrichit. ----------
// [mots reconnus, nom affiché, sujet, clé]
const OBJETS=[
[/silicone|joint.{0,20}(douche|baignoire|evier|lavabo|carrelage|salle)/,'les joints','fuite','joints'],
[/barre d appui|barre de maintien|main courante|\brampe/,'la barre d’appui','poser','appui'],
[/porte (de|du) (placard|meuble|cuisine|douche)/,'la porte du placard','poser','regler'],
[/chauff?e?.?eau|chauffo|chofo|cumulus|\bball?on\b|boiler/,'le chauffe-eau','fuite','chauffe'],
[/groupe de secu/,'le groupe de sécurité du chauffe-eau','fuite','chauffe'],
[/sani.?broyeur|broyeur/,'le broyeur des WC','fuite','wc'],
[/chasse d ?eau|mecanisme de chasse|flotteur|reservoir|tirette/,'la chasse d’eau','fuite','wc'],
[/abattant|lunette|cuvette/,'l’abattant des WC','poser','abattant'],
[/\bwc\b|toilette|\bchiotte|cabinet/,'les WC','fuite','wc'],
[/robinet d arret|vanne|arrivee d eau/,'le robinet d’arrêt','fuite','arret'],
[/robinet.{0,12}(jardin|exterieur|dehors|garage|terrasse)/,'le robinet extérieur','fuite','robinet'],
[/pommeau|douchette|colonne de douche|flexible/,'la douchette','fuite','douche'],
[/mitigeur|mitigeuse|mélangeur|melangeur/,'le mitigeur','fuite','robinet'],
[/robinet/,'le robinet','fuite','robinet'],
[/siphon|\bbonde/,'le siphon','fuite','evier'],
[/evier|\blevier\b/,'l’évier','fuite','evier'],
[/lavabo|lave.?main|vasque/,'le lavabo','fuite','evier'],
[/receveur|bac (a|de) douche|paroi de douche|cabine de douche/,'la douche','fuite','douche'],
[/\bdouche/,'la douche','fuite','douche'],
[/baignoire/,'la baignoire','fuite','douche'],
[/machine a laver|lave.?linge|lave.?vaisselle|seche.?linge/,'l’arrivée d’eau de la machine','fuite','machine'],
[/canalisation|evacuation|egout|tuyau|tuyauterie|conduite|\bpvc\b|cuivre/,'un tuyau','fuite','tuyau'],
[/compteur d eau/,'le compteur d’eau','fuite','tuyau'],
[/\bjoints?\b/,'un joint','fuite','joints'],
[/plafond|degat des eaux|infiltration|tache d humidite/,'de l’eau au plafond ou au mur','fuite','degat'],
[/boite aux? lettres?/,'la boîte aux lettres','serrure','bal'],
[/boite a cle|coffre a cle/,'la boîte à clés','serrure','connect'],
[/serrure (connectee|electronique)|digicode|smart ?lock|nuki|tedee/,'la serrure connectée','serrure','connect'],
[/porte de garage|portail|portillon/,'la porte de garage ou le portail','serrure','portail'],
[/porte blindee|blindage/,'la porte blindée','serrure','porte'],
[/multipoints?|trois points|3 points|5 points/,'la serrure multipoint','serrure','serrure'],
[/barillet|cylindre|canon de serrure/,'le cylindre de la serrure','serrure','serrure'],
[/serrur|\bseru/,'la serrure','serrure','serrure'],
[/verrou|loquet|targette|cadenas|entrebailleur/,'le verrou','serrure','serrure'],
[/\bcles?\b|\bclefs?\b|trousseau/,'la clé','serrure','cle'],
[/ferme.?porte|groom|\bgache/,'le ferme-porte ou la gâche','serrure','porte'],
[/baie vitree|porte.?fenetre|coulissant/,'la porte-fenêtre','poser','fenetre'],
[/velux|fenetre de toit/,'la fenêtre de toit','poser','fenetre'],
[/fenetre|chassis|cremone|oscillo/,'la fenêtre','poser','fenetre'],
[/poignee|bequille/,'la poignée','serrure','poignee'],
[/\bportes?\b/,'la porte','serrure','porte'],
[/volets? battants?|persienne/,'le volet battant','volet','battant'],
[/store banne|banne|\bstores?\b/,'le store','volet','store'],
[/volet|vollet/,'le volet roulant','volet','volet'],
[/tablier|\blames?\b/,'les lames du volet','volet','lames'],
[/sangle|manivelle|tringle oscillante/,'la sangle ou la manivelle du volet','volet','sangle'],
[/parquet|stratifi|sol flottant|\blino|vinyle|plancher/,'le parquet','poser','parquet'],
[/plinthe|barre de seuil/,'les plinthes','poser','pose'],
[/etagere|tablette/,'l’étagère','poser','pose'],
[/tringle|rideau|voilage/,'la tringle à rideaux','poser','pose'],
[/support.{0,6}(tele|tv)|television|\btele\b|\btv\b|ecran/,'le support de télé','poser','pose'],
[/tableau(?! elec)|\bcadres?\b|affiche/,'le cadre','poser','pose'],
[/miroir|glace murale/,'le miroir','poser','pose'],
[/porte.?manteau|patere|porte.?serviette|crochet/,'le porte-manteau','poser','pose'],
[/detecteur/,'le détecteur de fumée','poser','pose'],
[/moustiquaire/,'la moustiquaire','poser','pose'],
[/ikea|armoire|commode|\blit\b|buffet|bibliotheque|\bmeuble/,'le meuble','poser','meuble'],
[/placard|dressing|tiroir|charniere/,'le placard ou le tiroir','poser','regler'],
[/escalier|\bmarche grince/,'l’escalier','poser','regler'],
[/trou dans (le|un|mon) mur|reboucher|cheville|\bvis\b/,'le mur à reprendre','poser','mur'],
[/voiture|\bauto\b|scooter|\bmoto\b|camion/,'un véhicule','hors','hors'],
[/coffre.?fort/,'un coffre-fort','hors','hors'],
[/\bprises?\b|disjoncteur|interrupteur|tableau elec|court.?circuit|compteur elec|panne de courant|plus de courant|electricit|electricien|luminaire|\blampe|\blustre|ampoule|plafonnier|\bspots?\b|sonnette|interphone/,'l’électricité','hors','elec'],
[/chaudiere|radiateur|chauffage|\bpoele|clim|pompe a chaleur/,'le chauffage','hors','hors'],
[/toiture|\btoit\b|tuile|gouttiere|facade|ravalement|maconn|\bmur porteur|chemine|isolation/,'le toit ou le gros œuvre','hors','hors'],
[/papier peint|tapisserie/,'le papier peint','hors','hors'],
[/peinture|peindre|repeindre|\bpeint/,'la peinture','poser','peinture'],
[/carrelage|carreau|faience/,'le carrelage','hors','hors'],
[/\bvitres?\b|vitrage|carreau casse/,'la vitre','hors','hors'],
[/\bfrigo|refrigerateur|congelateur|\bfour\b|micro.?onde|plaque de cuisson|\bhotte/,'l’électroménager','hors','hors'],
[/jardin|pelouse|gazon|\bhaie|arbre|tondre|terrasse|cloture/,'le jardin','hors','hors'],
[/demenage|menage|nettoyage|ordinateur|internet|\bbox\b|wifi|cafard|souris|\brats?\b|guepe|puce|punaise/,'un autre service','hors','hors']];
// [mots reconnus, ce qu'il répond, clé]
const PANNES=[
[/cambriol|effraction|fractur/,'après un cambriolage','effraction'],
[/\bgele|\bgel\b/,'et ça a gelé','gele'],
[/\bperce(e|es|s)?\b|creve/,'et c’est percé','fuite'],
[/(plus|pas|moyen|peux|arrive) (pas |plus )?(a |de )?(le |la |les |l )?fermer/,'et ça ferme mal','ferme'],
[/(plus|pas) (a )?(le |la |les |l )?ouvrir/,'et ça ne s’ouvre plus','bloque'],
[/(perdu|egare|trouve plus|retrouve (pas|plus)).{0,25}cle|cles?.{0,12}(perdu|egaree?|volee?)/,'et elle est perdue ou volée','perdu'],
[/cles?.{0,12}(cassee?|coincee?|bloquee?|restee?)/,'et elle est cassée ou coincée','clecasse'],
[/(pas|plus|sans) d? ?eau chaude|eau.{0,10}(froide|tiede)|chauffe (pas|plus|mal)(?! eau)/,'et il n’y a plus d’eau chaude','froid'],
[/ne descen|descen\w* (plus|pas|mal)/,'et ça ne descend plus','bloque'],
[/(re)?mont\w* (plus|pas|mal)|ne (re)?monte/,'et ça ne monte plus','bloque'],
[/bouch(e|ee|es|er|ees)\b|refoul|deborde|(evacue|ecoule|part|vide) (pas|plus|mal)/,'et c’est bouché','bouche'],
[/\bfuit|\bfuie|goutt|\bcoul(e|ent|ait)\b|suint|perd de l ?eau|perte d eau|inond|eau partout|mouille|\beau par terre/,'et ça fuit','fuite'],
[/tourne dans le vide|tourne (pas|plus|mal)|ne tourne|\bdure?\b|grippe|force/,'et ça tourne mal','bloque'],
[/ne (se )?ferme|ferm\w* (plus|pas|mal)/,'et ça ferme mal','ferme'],
[/s ouvre (pas|plus|mal)|ouvr\w* (plus|pas|mal)|ne s ouvre/,'et ça ne s’ouvre plus','bloque'],
[/bloqu|coinc/,'et c’est bloqué','bloque'],
[/de travers|penche|deraille/,'et c’est de travers','travers'],
[/cass|brise|abime|fendu|fissur|tordu|arrache|tombe|decroch|\bhs\b|foutu|\bmorte?\b|pete\b/,'et c’est cassé','casse'],
[/(marche|fonctionne|repond|demarre)\w* (plus|pas|mal)|en panne|tombe en panne/,'et ça ne marche plus','panne'],
[/grince|couine|bruit|siffle|vibre|claque tout/,'et ça fait du bruit','bruit'],
[/frott|racle|accroche par/,'et ça frotte','frotte'],
[/moisi|noirci|\bnoirs?\b/,'et il y a de la moisissure','moisi'],
[/\bpue|odeur|sent mauvais/,'et ça sent mauvais','odeur'],
[/chang|remplac|renouvel|\bneuf|nouvelle?\b/,'pour un remplacement','changer'],
[/\bpose[rz]?\b|install|\bmonter\b|montage|fixer|accrocher|mettre (un|une|en place)/,'pour une pose','pose'],
[/repar|arranger|regler|reglage|refaire/,'pour une réparation','reparer']];
// Les questions propres à un objet : [question, réponses rapides, déjà dit si…]
const QUESTIONS={
chauffe:{fuite:['D’où vient l’eau, si vous le voyez ?',['Du petit robinet sous l’appareil','Du bas de la cuve','D’un tuyau','Je ne sais pas'],/robinet|cuve|tuyau|groupe/],autre:['Quel âge a-t-il, à peu près ?',['Moins de 5 ans','5 à 10 ans','Plus de 10 ans','Je ne sais pas'],/\d+ ans/]},
wc:{bouche:['Est-ce que l’eau redescend un peu ?',['Oui, lentement','Non, pas du tout'],/lentement|redescend/],fuite:['L’eau coule où ?',['Dans la cuvette, sans arrêt','Par terre','Derrière les WC'],/cuvette|par terre|derriere/],autre:['Que fait la chasse d’eau ?',['Elle ne tire plus','Elle ne se remplit plus','Elle coule sans arrêt'],/tire|rempli|sans arret/]},
robinet:{fuite:['Il fuit où ?',['Au bout, ça goutte','À la base','Sous le meuble'],/au bout|base|sous|goutt/],autre:['C’est dans quelle pièce ?',['Cuisine','Salle de bain','Dehors'],/cuisine|salle|jardin|dehors|exterieur|garage/]},
cle:{perdu:['Avez-vous un double, ou êtes-vous dehors ?',['J’ai un double','Pas de double','Je suis bloqué dehors'],/double|dehors/],clecasse:['Le morceau est-il resté dans la serrure ?',['Oui','Non','Je suis bloqué dehors'],/dans la serrure|dehors/],autre:['Arrivez-vous encore à fermer à clé ?',['Oui, ça ferme','Non, ça ne ferme plus','Je suis bloqué dehors'],/dehors/]},
bal:{autre:['Il faut remplacer la serrure ou la boîte entière ?',['La serrure','La boîte entière','Je ne sais pas'],/serrure|entiere/]},
connect:{autre:['C’est pour une pose ou un dépannage ?',['Une pose','Un dépannage'],/pose|install|marche|panne|repar/]},
portail:{autre:['C’est la serrure, ou le mécanisme ?',['La serrure','Le mécanisme ou le moteur','Je ne sais pas'],/serrure|moteur|mecanisme/]},
poignee:{autre:['C’est une porte ou une fenêtre ?',['Porte d’entrée','Porte intérieure','Fenêtre'],/porte|fenetre|entree|interieur/]},
fenetre:{autre:['Qu’est-ce qui vous gêne ?',['Elle ferme mal','Elle frotte','La poignée est cassée','Il y a un courant d’air'],/./]},
peinture:{autre:['C’est pour peindre en blanc ?',['Oui, en blanc','Non, une autre couleur'],/\bblanc/]},
parquet:{autre:['Quelle surface environ ?',['Moins de 15 m²','15 à 30 m²','Plus de 30 m²'],/\d+ ?m/]},
meuble:{autre:['C’est un meuble à monter, ou à réparer ?',['À monter','À réparer','À fixer au mur'],/monter|montage|repar|cass|fixer/]},
appui:{autre:['Elle serait posée où ?',['Dans la douche','Aux toilettes','Dans l’escalier'],/douche|wc|toilette|escalier|baignoire/]},
degat:{autre:['Est-ce que ça coule encore ?',['Oui, ça continue','Non, c’est une tache'],/tache|coule/]},
joints:{autre:['C’est dans quelle pièce ?',['La douche','La baignoire','La cuisine'],/douche|baignoire|cuisine|evier|lavabo/]}};
// Les bons gestes en attendant
const GESTES={
'chauffe:fuite':'En attendant, coupez le courant du chauffe-eau au tableau électrique, puis son arrivée d’eau. Si ça goutte seulement pendant qu’il chauffe, au petit robinet dessous, c’est souvent normal.',
'wc:fuite':'En attendant, fermez le petit robinet à côté des WC : l’eau s’arrêtera.',
'evier:fuite':'En attendant, fermez les petits robinets sous l’évier et posez une bassine.',
'machine:fuite':'En attendant, fermez le robinet derrière la machine et débranchez-la si le sol est sec.',
'cle:clecasse':'N’essayez pas de forcer, et gardez bien les morceaux : ils peuvent servir.',
'degat:*':'Prenez des photos et prévenez votre assurance. Si l’eau vient d’au-dessus, prévenez aussi le voisin ou le syndic.',
'*:bouche':'Évitez les produits chimiques : ils abîment les tuyaux et compliquent la réparation.',
'volet:bloque':'Évitez d’insister sur le bouton ou de tirer sur le volet : cela peut abîmer le moteur.',
'joints:moisi':'En attendant, aérez bien la pièce après chaque douche.'};
const PRENOMS=new Set('adam adele adeline adrien agathe agnes ahmed aicha alain alban albert alessandro alex alexandra alexandre alexia alexis alfred ali alice alicia aline alix amandine amelie amine amir ana anais andre andrea angela angelique anita anna annabelle anne annick annie anthony antoine antonio arlette armand arnaud arthur astrid aude audrey augustin aurelie aurelien aurore axel aya ayoub baptiste barbara bastien beatrice benedicte benjamin benoit bernadette bernard bertrand bilal brahim brice brigitte bruno camille carine carla carlos carmen carole caroline catherine cathy cecile cedric celia celine chantal charles charlene charlotte chloe christelle christian christiane christine christophe cindy claire clara clarisse claude claudette claudine clement clemence coralie corentin corinne cyril cyrille damien daniel daniele danielle david deborah delphine denis denise diane didier dimitri dominique dorothee dylan edith edouard elena elia eliane elias elisa elisabeth elise elodie eloise emeline emilie emilien emma emmanuel emmanuelle enzo eric erika ernest estelle esther ethan etienne eva evelyne fabien fabienne fabrice fanny farid fatiha fatima fatma felix fernand fernande firmin flavie florence florent florian floriane franck francine francis francisco francois francoise frank fred frederic frederique gabriel gabrielle gaelle gaetan genevieve geoffrey georges georgette gerald geraldine gerard germaine ghislaine gilbert gilles gisele giuseppe gregory guillaume gustave guy hakim hamid hannah hans hasan hassan helene henri henriette herve hubert hugo hugues ibrahim ines irene isabelle ismael ivan jacqueline jacques jamal james jason jean jeanine jeanne jeannine jennifer jeremie jeremy jerome jessica joel joelle johan johanna john jonathan jordan jorge jose joseph josephine josette josiane juan jules julia julian julie julien juliette justin justine karim karima karine karl katia kenza kevin khadija khaled klaus laetitia laila laura laure laurence laurent laurie lea leila lena leo leon leonie leopold lilian liliane lina linda lionel lisa loic lola lorenzo lou louis louisa louise luc luca lucas lucette lucie lucien lucienne ludivine ludovic lydia lydie madeleine mael maelle magali malik manon manuel marc marcel marcelle margaux margot marguerite maria marie marina marine mario marion marius marjorie marlene martin martine mathieu mathilde mathis matteo matthias matthieu maud maurice max maxime medhi mehdi melanie melissa michael michel michele micheline mickael mireille mohamed mohammed monique morgan morgane mourad mustapha myriam nabil nadege nadia nadine nassim natacha nathalie nathan nicolas nicole nina noah noe noel noelle nora norbert nour odette odile olga olivia olivier omar oscar paola pascal pascale patrice patricia patrick paul paula paule paulette pauline pedro perrine peter philippe pierre pierrette quentin rachel rachid raoul raphael raymond raymonde regine regis remi remy renaud rene renee richard robert roberto robin rodolphe roger roland rolande romain romane rosa rose roxane ruben sabine sabrina said salima salome samia samir samuel sandra sandrine sandy sara sarah sebastien serge severine simon simone sofia sofiane solange solene sonia sophie stephane stephanie steve steven suzanne sylvain sylvaine sylvie tania tatiana teo theo theodore therese thibault thibaut thierry thomas tiffany tim timothee tom tony ugo valentin valentine valerie vanessa vera veronique victor victoria vincent virginie vivien viviane walter wendy wilfried william xavier yacine yann yannick yasmina yasmine yohan yolande youcef youssef yves yvette yvonne zoe'.split(' '));
// Les fautes de frappe : il cherche le mot connu le plus proche
const CONNUS='serrure verrou cylindre barillet poignee fenetre portail volet roulant manivelle telecommande robinet mitigeur toilettes lavabo baignoire siphon canalisation evacuation chauffe plafond etagere tringle rideau parquet stratifie plinthe placard miroir armoire charniere abonnement airbnb syndic locataire immeuble bloque coince fuite goutte bouche casse detecteur moustiquaire chaudiere radiateur disjoncteur interrupteur electricite carrelage peinture mulhouse huningue sierentz bartenheim blotzheim altkirch hegenheim habsheim rixheim'.split(' ');
const SURS=new Set((OBJETS.concat(PANNES).map(o=>o[0].source).join(' ')+' classe boucle caisse chaine chaise comme cause couche compte course bouton bouger bouge bonne petite passe place porter partir plante photo volets volee moment maison mettre toujours gouter').match(/[a-z]{5,}/g));
const ecart=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const corrige1=n=>n.split(' ').map(w=>{const m=w.replace(/[^a-z]/g,'');if(m.length<5||PRENOMS.has(m)||SURS.has(m)||CONNUS.some(k=>m.startsWith(k)))return w;const max=m.length>8?2:1;let r=w,b=max+1;for(const k of CONNUS)if(k[0]===m[0]&&k.length>4){const e=ecart(m.replace(/s$/,''),k.replace(/s$/,''));if(e<b){b=e;r=k}}return r}).join(' ');
// ---------- Ce qu'il sait deviner ----------
const SUJETS={
serrure:{b:'Serrurerie',t:'pour une porte ou une serrure',m:[[/serrur|cylindre|barillet|verrou|\bcles?\b|boite a cle|gache|penne/,3],[/\bportes?\b|poignee|portail/,2],[/claque|enferme|dehors|cambriol|effraction|blinda/,2]]},
volet:{b:'Volets roulants',t:'pour un volet roulant',m:[[/volet|store|persienne/,4],[/\blames?\b|tablier|sangle|manivelle|telecommande|\bmoteur/,2],[/descend plus|monte plus|remonte plus|ne (descend|monte|remonte)/,2]]},
fuite:{b:'Plomberie',t:'pour de la plomberie',m:[[/robinet|mitigeur|\bwc\b|toilette|chasse d|siphon|evier|lavabo|\bplomb|tuyau|canalisation|\bjoint|chauffe.?eau|\bbonde/,3],[/\bfuit|\beau\b|goutt|\bcoule|inond|\bbouchee?s?\b|humid/,2],[/douche|baignoire/,1]]},
poser:{b:'Petits travaux',t:'pour un petit travail à la maison',m:[[/etagere|tringle|rideau|cadre|miroir|parquet|stratifi|plinthe|tableau|abattant|meuble|placard|tiroir/,3],[/accroch|fixer|fixation|\bpos(er|e|ez)\b|percer|\bmonter\b|bricol|petits? travaux/,2],[/fenetre|grince|frotte/,2]]},
bain:{b:'Salle de bain',t:'pour un projet de salle de bain',m:[[/(refaire|refection|renov|nouvelle|changer|remplacer|projet|creer|moderni).{0,25}(salle de bain|salle d eau|douche|baignoire)/,6],[/salle de bains?|salle d eau/,2]]},
pro:{b:'Syndic ou agence immobilière',t:'pour des logements que vous gérez',m:[[/relouer|relocation|remise en (location|etat)|etat des lieux|locataire (part|s en va|quitte|est parti)|depart .{0,12}locataire/,7],[/syndic|\bagence|concierger|coproprie|\bgere\b|gestionnaire|parties communes/,5],[/airbnb|voyageur|saisonnier|locataire|immeuble/,3]]},
hors:{b:'Autre',t:'pour autre chose',m:[]},
abo:{b:'Abonnement pro et Airbnb',t:'pour l’abonnement pro',m:[[/abonn/,6],[/contrat d entretien|controle annuel/,4]]}};
const ZONE1='kembs,saint louis,st louis,huningue,village neuf,rosenau,sierentz,bartenheim,blotzheim,hegenheim,hesingue,habsheim,ottmarsheim,rixheim,sausheim,baldersheim'.split(','),ZONE2='mulhouse,illzach,pfastatt,richwiller,kingersheim,wittenheim,ruelisheim,morschwiller,brunstatt,didenheim,illfurth,altkirch,waldighoffen,hirsingue,dannemarie,fessenheim,riedisheim,lutterbach,ferrette'.split(',');
const JOLI={'saint louis':'Saint-Louis','st louis':'Saint-Louis','village neuf':'Village-Neuf',hegenheim:'Hégenheim',hesingue:'Hésingue'},cap=s=>s.replace(/(^|[\s-])(\S)/g,(m,a,b)=>a+b.toUpperCase());
const CPS=z=>{try{return z===1?Z1:Z2}catch(_){return{}}};
function lieu(n){const p=' '+n.replace(/[-,.;!?]/g,' ').replace(/\s+/g,' ')+' ',c=(n.match(/\b68\d{3}\b/)||[])[0]||'';for(const[l,z]of[[ZONE1,1],[ZONE2,2]])for(const v of l)if(p.includes(' '+v+' '))return{v:(c?c+' ':'')+(JOLI[v]||cap(v)),z};if(c&&CPS(1)[c])return{v:c,z:1};if(c&&CPS(2)[c])return{v:c,z:2};return null}
const objets=n=>{const v=[];for(const o of OBJETS)if(o[0].test(n)&&!v.some(x=>x[2]===o[2]&&(x[3]===o[3]||x[2]==='serrure'||x[2]==='volet')))v.push(o);return v};
const panne=n=>PANNES.find(([r])=>r.test(n))||null;
function sujet(t){const n=corrige1(t),o=objets(n);let m=null,s=1;for(const k in SUJETS){let p=SUJETS[k].m.reduce((a,[r,v])=>a+(r.test(n)?v:0),0);o.forEach((x,i)=>{if(x[2]===k)p+=k==='hors'?(/v[ée]hicule|coffre/.test(x[1])?12:x[3]==='elec'?5:4):i?1.5:3});if(p>s){s=p;m=k}}return m}
const du=l=>l.replace(/^le /,'du ').replace(/^les /,'des ').replace(/^(la |l’)/,'de $1').replace(/^un /,'d’un ').replace(/^de l’eau/,'d’eau');
const tel=t=>{const m=t.match(/(?:\+|\b00)\d{1,3}[\s.\-]?(?:\(0\))?(?:[\s.\-]?\d){8,11}|\b0\d(?:[\s.\-]?\d){8,10}\b/);return m?m[0].trim():''},mail=t=>(t.match(/[^\s@<>,;:]+@[^\s@<>,;]+\.[a-z]{2,}/i)||[''])[0];
// « je m'appelle madame Julia » : il retient Julia et la salue
const CIVIL=/^(?:m\.|mr\.?|mme\.?|mlle|monsieur|madame|mademoiselle)\s+/i,PASNOM=/^(et|je|j|mon|ma|mes|a|à|de|le|la|les|un|une|qui|car|mais|c|il|elle|pour|dans|sur|habite|ai|jai|jhabite|suis|ya|y|voila|en|au|aux|du|des|pas|plus|tres|trop|toujours|encore|besoin|probleme|souci|veux|voudrais|cherche|merci|svp|stp|bonjour|avec|vous|nous|on)$|['’]/i;
const PRESENTE=/(?:je\s*m\s*['’ ]?\s*app?ell?e?s?|je me nomme|mon (?:nom|pr[ée]nom) (?:est|c['’ ]est)|moi c['’ ]?est|je suis (?=(?:m\.|mr|mme|monsieur|madame|mademoiselle)\b))\s+((?:(?:m\.|mr\.?|mme\.?|monsieur|madame|mademoiselle)\s+)?[A-Za-zÀ-ÿ-]+(?:[ ]+[A-Za-zÀ-ÿ'’-]+)?)/i;
const saluer=()=>{if(d.prenom&&!d.salut){d.salut=1;dit('Bonjour '+d.prenom+' !'+(N(d.prenom)==='julien'?' Tiens, le même prénom que l’artisan !':''))}};
// « je suis Julien », « c'est Marie », « ici Paul Durand », ou juste « Julien »
function prenomSeul(t){const m=t.match(/(?:^|[\s,.!])(je suis|jsuis|chuis|c['’ ]?est|ici|de la part de|moi)\s+([A-Za-zÀ-ÿ-]+)(?:\s+([A-Za-zÀ-ÿ'’-]+))?/i),seul=t.trim().match(/^(?:(?:bonjour|bonsoir|salut|coucou|hello)[\s,.!]+)?([A-Za-zÀ-ÿ-]+)(?:\s+([A-Za-zÀ-ÿ'’-]+))?[\s.!]*$/i);
 if(m){const w=m[2],k=N(w).split('-')[0],dit1=/suis|chuis/i.test(m[1]);if((PRENOMS.has(k)&&(dit1||!/^(claire|rose|marine|martin|noel|max)$/.test(k)))||(dit1&&/^[A-ZÀ-Ý][a-zà-ÿ]{2,}/.test(w)&&!PASNOM.test(w)&&!objets(N(w)).length&&!panne(N(w))&&!/^(locataire|proprietaire|syndic|seule?|desole|presse|client|agent|gerant|gestionnaire|retraite|handicape)/.test(N(w))))return{i:m.index,l:m[0].length,w:[w,m[3]].filter(Boolean)}}
 if(seul&&!/^(bonjour|bonsoir|salut|coucou|hello)[ ,.!]+julien\W*$/.test(N(t))&&PRENOMS.has(N(seul[1]).split('-')[0])&&(!seul[2]||sujet(N(seul[2]))===null&&!panne(N(seul[2]))&&!PASNOM.test(seul[2])))return{i:0,l:t.length,w:[seul[1],seul[2]].filter(Boolean)};return null}
function lire(t){const n=N(t);let reste=t;if(!d.lieu){const l=lieu(n)||lieu(corrige1(n));if(l)d.lieu=l}if(!d.tel)d.tel=tel(t);if(!d.mail)d.mail=mail(t);
 {let m=t.match(PRESENTE),r=m?{i:m.index,l:m[0].length,w:m[1].replace(CIVIL,'').split(/\s+/).filter(Boolean)}:CIVIL.test(t.trim())&&t.trim().split(/\s+/).length<4&&sujet(n)===null?{i:0,l:t.length,w:t.trim().replace(CIVIL,'').split(/\s+/)}:prenomSeul(t);
 if(r&&r.w[0]&&!PASNOM.test(r.w[0])){const fin=t.slice(r.i+r.l),b=r.w[1]&&!PASNOM.test(r.w[1])&&sujet(N(r.w[1]))===null&&!panne(N(r.w[1]))&&/^\s*($|[,.!;:]|et\b)/.test(fin);if(!d.prenom){d.prenom=cap(r.w[0]);if(b)d.nom=cap(r.w[1])}
  const k=r.i+r.l-(r.w[1]&&!b?r.w[1].length:0);reste=(t.slice(0,r.i)+' '+t.slice(k)).replace(/^\s*(bonjour|bonsoir|salut|coucou|hello)?[\s,.!;:]*(et |, )?/i,'').replace(/\s+/g,' ').trim()}}
 if(!d.rue){const r=t.match(/\b\d{1,4}\s?(?:bis|ter|[a-d]\b)?,?\s+(?:rue|avenue|av\.|route|chemin|impasse|place|all[ée]e|boulevard|quai|passage|square)\s+[^,.;\n]+/i);if(r)d.rue=r[0].trim().replace(/\s+(?:à|a)\s+\S+$/,'')}
 if(/urgen|tout de suite|\bvite\b|au secours|coule partout|inond/.test(n))d.urgent=1;return reste}
// ---------- Un mot gentil, adapté à la situation, une seule fois ----------
const couper=()=>{if(!d.coupe){d.coupe=1;dit('Le premier geste : coupez l’arrivée d’eau générale, souvent près du compteur.','al')}};
function coeur(){if(d.coeur)return;d.coeur=1;mots();if(d.sujet==='fuite'&&/eau partout|coule partout|inond|beaucoup d eau|eclate/.test(N(d.souci||''))){d.urgent=1;couper()}}
function mots(){const n=corrige1(N(d.souci||'')),a=x=>dit(x);
 if(/cambriol|effraction/.test(n))return a('Je suis vraiment désolé pour vous. C’est un choc, prenez votre temps.');
 if(/panique|stress|\bpeur|marre|\bgalere|desesper|pleure|au secours|aidez|catastrophe|horrible/.test(n))return a('Je comprends, c’est éprouvant. Respirez, on va avancer pas à pas, ensemble.');
 switch(d.sujet){
 case'serrure':return a(/dehors|enferme|claque/.test(n)?'Oh, se retrouver coincé dehors, ce n’est vraiment pas drôle. Pas de panique, voyons tout de suite quoi faire.':'Une porte qui fait des siennes, c’est stressant. Pas de panique, on va regarder ça ensemble.');
 case'volet':return a('Ah, les volets, ça lâche toujours au mauvais moment ! Pas de panique, on va regarder ça ensemble.');
 case'fuite':if(d.pan&&d.pan[2]==='froid')return a('Aïe, pas d’eau chaude, ce n’est vraiment pas agréable, surtout en hiver. Pas de panique, on va regarder ça ensemble.');return a((d.pan&&d.pan[2]==='fuite')||/inond|eau (partout|au plafond)/.test(n)?'Aïe, voir de l’eau couler chez soi, ça inquiète. Pas de panique, on prend les choses dans l’ordre.':'Aïe, ce n’est pas agréable au quotidien. Pas de panique, on va regarder ça ensemble.');
 case'poser':return a(d.pan&&!/pose|changer/.test(d.pan[2])?'Ah, c’est agaçant, ce genre de chose. Pas de panique, on va regarder ça ensemble.':'Ah, ces petites choses qu’on remet toujours à plus tard ! Vous avez bien fait de venir.');
 case'bain':return a('Oh, un beau projet !');
 case'hors':return a('Pas d’inquiétude, on va voir ce qu’on peut faire.');
 case'pro':return a('Gérer des logements, ce n’est pas de tout repos. Voyons comment vous simplifier la vie.');
 case'abo':return a('Bonne idée : avoir l’esprit tranquille, ça n’a pas de prix.')}}
const OK=()=>d.muet?(d.muet=0,''):['C’est noté.','Parfait, merci.','Très bien.'][(d.ok=(d.ok||0)+1)%3]+' ';
// ---------- La conversation ----------
const MENU=()=>[['Une porte, une serrure',()=>choisi('serrure')],['Un volet roulant',()=>choisi('volet')],['Une fuite, un robinet',()=>choisi('fuite')],['Un objet à poser',()=>choisi('poser')],['Les prix',prix],['Les abonnements',abo],['Je gère des logements',()=>choisi('pro')],['Une salle de bain',()=>choisi('bain')]];
// Au départ, pas de cases : juste une question. La liste reste à portée de ceux qui n'aiment pas écrire.
const LISTE=[['Je préfère choisir dans une liste',()=>{dit('D’accord, choisissez :');attend('souci');choix(MENU())},'s']];
function attend(e,place='Écrivez ici',type='text',auto='off'){etape=e;champ.type=type;champ.placeholder=place;champ.autocomplete=auto;champ.name=auto==='off'?'reponse':auto}
const vide=()=>choix([]);
const debut=()=>{const q={prenom:d.prenom,nom:d.nom,rue:d.rue,lieu:d.lieu,tel:d.tel,mail:d.mail,salut:d.salut};d=q;corrige=envoi=0;dit('Un souci à la maison ? Pas de panique. Racontez-moi ce qui se passe, avec vos mots.');attend('souci','Mon volet ne descend plus…');choix(LISTE)};
function choisi(k){d.sujet=k;d.besoin=SUJETS[k].b;coeur();precise()}
// Une question pour mieux comprendre, sauf si la réponse est déjà dans la phrase
function geste(){const k=d.cle,p=d.pan&&d.pan[2],g=GESTES[k+':'+p]||GESTES[k+':*']||GESTES['*:'+p];if(g&&!d.geste){d.geste=1;d.coupe=d.coupe||k==='chauffe'||k==='wc'||k==='evier'||k==='machine';dit(g,'al')}}
function precise(){const n=corrige1(N(d.souci||'')),q=(t,o)=>{d.q=t;dit(t);attend('detail');choix(o.map(x=>[x,()=>detail(x)]))};
 if(d.souci&&!['pro','bain','abo'].includes(d.sujet)){regarde();
  if(d.sujet==='hors'){dit('Je ne suis pas sûr que Julien s’occupe de ça. Je lui transmets votre demande, et il vous dira franchement s’il peut vous aider.');return detail('')}
  if(/dehors|enferme|(porte|elle|s est) .{0,8}claque/.test(n)&&d.sujet==='serrure')return bloque();
  geste();const Q=QUESTIONS[d.cle],z=Q&&(Q[d.pan&&d.pan[2]]||Q.autre);if(z)return z[2].test(n)?detail(''):q(z[0],z[1]);
  if(d.cle==='battant'||d.cle==='store')return d.pan?detail(''):q('Qu’est-ce qui ne va pas ?',['C’est bloqué','C’est cassé','C’est pour une pose']);
  if(d.sujet==='fuite'){if(d.pan&&d.pan[2]!=='fuite')return detail('');if(d.pan)return/goutt|partout|beaucoup|inond|suint/.test(n)?detail(''):q('C’est plutôt du goutte-à-goutte, ou ça coule vraiment ?',['Du goutte-à-goutte','Ça coule vraiment','Je ne sais pas']);return q('Et qu’est-ce qui se passe exactement ?',['Ça fuit','C’est bouché','C’est cassé','C’est à remplacer'])}
  if(d.sujet==='serrure'&&d.pan&&d.pan[2]==='changer')return q('C’est pour quelle raison ?',['J’ai perdu une clé','Elle marche mal','Je viens d’emménager']);
  if(d.sujet==='serrure'&&d.pan&&/frotte|bruit|pose/.test(d.pan[2]))return detail('');
  if(d.sujet==='serrure'&&!d.pan)return q('Et qu’est-ce qui se passe exactement ?',['Ça ferme mal','C’est bloqué','C’est cassé','C’est à remplacer']);
  if(d.sujet==='poser'&&d.pan&&d.pan[2]!=='pose')return detail('')}
 switch(d.sujet){
 case'serrure':if(/dehors|enferme|claque/.test(n))return bloque();if(!d.souci)return q('Que se passe-t-il avec la porte ou la serrure ?',['Je suis bloqué dehors','La clé tourne mal','La porte ferme mal','Changer la serrure']);return q('Arrivez-vous encore à fermer la porte à clé ?',['Oui, ça ferme','Non, ça ne ferme plus','Je suis bloqué dehors']);
 case'volet':if(!d.souci)return q('Que fait votre volet ?',['Il ne descend plus','Il ne monte plus','Il est de travers','Des lames sont cassées']);if(/moteur|electri|telecommande|interrupteur|sangle|manivelle|manuel/.test(n))return detail('');return q('Votre volet marche avec quoi ?',['Un moteur','Une sangle ou une manivelle','Je ne sais pas']);
 case'fuite':if(!d.souci)return q('Qu’est-ce qui ne va pas ?',['Un robinet goutte','Les WC coulent','Ça fuit sous l’évier','C’est bouché']);if(/bouche/.test(n)&&!/fuit|coule/.test(n)||/goutte/.test(n))return detail('');return q('Est-ce que l’eau coule en ce moment ?',['Oui, elle coule','Un peu, goutte à goutte','Non, ça ne coule pas']);
 case'poser':if(!d.souci)return q('Qu’avez-vous à poser ou à réparer ?',['Une étagère','Une tringle ou un cadre','Une porte qui frotte','Du parquet stratifié']);if(/grince|frotte|repar|casse|ferme/.test(n))return detail('');return /parquet|stratifi/.test(n)?q('Quelle surface environ ?',['Moins de 15 m²','15 à 30 m²','Plus de 30 m²']):q('Avez-vous déjà le matériel à poser ?',['Oui, je l’ai','Pas encore']);
 case'hors':return detail('');
 case'pro':if(/relouer|relocation|remise en (location|etat)|etat des lieux|locataire (part|s en va|quitte|est parti)|depart .{0,12}locataire/.test(n)){d.besoin='Prêt à relouer (agence, syndic)';dit('Julien a un forfait pour ça : Prêt à relouer. Il contrôle le logement, vous envoie un rapport avec photos, puis répare. La demi-journée est à 290 € HT, la journée à 470 € HT, pièces en plus. La peinture, en blanc, est sur devis. Pour une agence, un syndic ou un bailleur, le premier contrôle est offert autour de Kembs.');return q('Quand le logement se libère-t-il ?',['Il est déjà vide','Ce mois-ci','Plus tard'])}if(/airbnb|voyageur|saisonnier|concierger/.test(n))d.besoin='Abonnement pro et Airbnb';if(/\d+ (logement|appartement|lot|immeuble|maison|studio)/.test(n))return detail('');return q('Combien de logements gérez-vous ?',['Un seul logement','2 à 10 logements','Plus de 10 logements']);
 case'bain':dit('Julien prend quelques salles de bain dans l’année, selon son planning.');if(/par une douche|refaire|renov/.test(n))return detail('');return q('Quel est votre projet ?',['Tout refaire','Une douche à la place de la baignoire','Juste quelques réparations']);
 case'abo':return q('C’est pour une maison ou un appartement ?',['Une maison','Un appartement'])}
 detail('')}
function bloque(){d.urgent=1;if(!/dehors|claque|enferme/.test(N(d.souci||'')))d.souci=(d.souci?d.souci+'. ':'')+'Je suis bloqué dehors';dit('Le plus rapide est d’appeler Julien.\nPréparez une pièce d’identité et un justificatif : bail, quittance, titre de propriété ou attestation d’assurance.');if(R.ouverture)dit(R.ouverture+' Pour une urgence avant cette date, voyez avec un autre serrurier.','al');attend('coord');choix([['Appeler Julien','tel:+33646664222','f'],['Laisser mes coordonnées',()=>suite()],['Autre question',debut,'s']])}
function detail(x){if(d.cle==='peinture'&&/autre couleur|^non|couleur/.test(N(x||'')))dit('Julien peint uniquement en blanc. Je lui transmets quand même votre demande, il vous dira ce qu’il peut faire.');if(/bloquee? dehors/.test(N(x)))return bloque();if(x){if(!d.souci)d.souci=x;else d.detail=/^(oui|non|un peu|ouais)\W*$/i.test(x)&&d.q?d.q+' '+x:x}
 const n=N((d.souci||'')+' '+(d.detail||''));
 if(d.sujet==='fuite'&&/coule vraiment|elle coule|coule partout|inond/.test(n)&&!/ne coule pas/.test(n))couper();
 if(d.sujet==='volet'&&!/battant|store|sangle/.test(d.cle||''))dit('Si vous pouvez, préparez une photo du volet et de l’étiquette du moteur. Cela aide Julien à prévoir la bonne pièce.');
 suite()}
// Il demande seulement ce qui manque encore
function suite(){
 if(corrige){corrige=0;return recap()}
 if(!d.lieu){dit('Dans quelle commune êtes-vous ?');attend('lieu','Votre commune','text','address-level2');return choix(['Kembs','Saint-Louis','Huningue','Sierentz','Mulhouse'].map(v=>[v,()=>commune(v)]))}
 if(!d.prixDit)return tarifLieu();
 if(!d.intro&&!(d.prenom&&d.nom&&d.rue&&d.tel&&d.mail)){d.intro=1;dit((d.prenom?'On y est presque, '+d.prenom+'. ':'On y est presque. ')+'Encore quelques informations, et Julien aura tout pour vous répondre.')}
 if(!d.prenom){dit('Votre prénom et votre nom ?');attend('nom','Prénom et nom','text','name');return vide()}
 if(!d.nom){dit('Quel est votre nom de famille ?');attend('famille','Votre nom','text','family-name');return vide()}
 if(!d.rue){dit(OK()+'Quelle est votre adresse ? Le numéro et la rue.');attend('rue','12 rue du Rhin','text','street-address');return vide()}
 if(!d.tel){dit(OK()+'À quel numéro Julien peut-il vous appeler ?');attend('tel','06 12 34 56 78','tel','tel');return vide()}
 if(!d.mail){dit(OK()+'Dernière question : votre adresse e-mail ?');attend('mail','vous@exemple.fr','email','email');return choix([['Je n’ai pas d’e-mail',()=>{d.mail='aucun';suite()},'s']])}
 recap()}
function commune(v){d.lieu=lieu(N(v))||lieu(corrige1(N(v)))||{v:cap(v.trim()),z:0};suite()}
function tarifLieu(){d.prixDit=1;const z=d.lieu.z,n=N((d.souci||'')+' '+(d.detail||''));
 if(d.sujet==='abo')dit('L’abonnement est réservé aux syndics, aux agences et aux logements Airbnb : 40 € HT par mois et par logement (48 € TTC), avec un engagement de 12 mois. Pour une maison, je viens simplement à la demande, au tarif du dépannage.');
 else if(['pro','bain','hors'].includes(d.sujet));
 else if(/peint|peindre/.test(n))dit('Pour la peinture, le prix dépend de la surface et de l’état des murs. Julien vous fait un devis.');
 else if(/parquet|stratifi/.test(n))dit('Pour un parquet, le prix dépend de la surface et de l’état du sol. Julien vous fait un devis.');
 else if(d.sujet==='poser'&&/kembs/i.test(d.lieu.v)){d.besoin='Le Petit Coup de Main';dit('À Kembs, il y a le Petit Coup de Main : 98 € TTC, déplacement compris, pour 30 minutes maximum. Vous achetez le matériel, Julien le pose.')}
 else if(z)dit('Pour vous donner une idée : '+(z===1?P1:P2)+' TTC pour une heure, déplacement compris, en semaine. Les pièces sont en plus, toujours sur devis.');
 else dit('Julien regardera s’il peut venir chez vous, et vous donnera le prix avant de se déplacer.');
 suite()}
const fiche=()=>['Besoin : '+(d.besoin||'Autre')+(d.urgent?' (urgent)':''),'Souci : '+(d.souci||'à préciser')+(d.detail?' / '+d.detail:'')+(d.plus?' / '+d.plus:''),'Nom : '+d.nom,'Prénom : '+d.prenom,'Adresse : '+d.rue+(lieu(N(d.rue))?'':', '+d.lieu.v),'Téléphone : '+d.tel,'E-mail : '+d.mail].join('\n');
const PAR=()=>{const u=encodeURIComponent('Bonjour Julien,\n'+fiche());return[['WhatsApp','https://wa.me/33646664222?text='+u],['SMS','sms:+33646664222?&body='+u]]};
function recap(){fin=1;attend('recap','Une question ?');dit('Merci '+d.prenom+', j’ai tout noté. Vous voulez bien relire ?');dit(fiche(),'v');if(R.ouverture)dit(R.ouverture,'al');
 const p=el('p',{className:'as-n'},'Vos coordonnées servent uniquement à vous répondre. ',el('a',{href:L('mentions-legales','#donnees'),textContent:'En savoir plus',target:'_blank'}));log.append(p);
 choix([['Envoyer à Julien',envoyer,'f'],['Corriger',corriger],...PAR()])}
function corriger(){dit('Que voulez-vous corriger ?');const c=(t,q,...a)=>[t,()=>{corrige=1;dit(q);attend(...a);vide()}];choix([c('Le souci','Décrivez le souci avec vos mots.','resouci'),c('Le nom','Votre prénom et votre nom ?','nom','Prénom et nom','text','name'),c('L’adresse','Le numéro et la rue ?','rue','12 rue du Rhin','text','street-address'),c('La commune','Votre commune ?','lieu','Votre commune'),c('Le téléphone','Votre numéro ?','tel','06 12 34 56 78','tel','tel'),c('L’e-mail','Votre adresse e-mail ?','mail','vous@exemple.fr','email','email')])}
async function envoyer(){if(envoi)return;envoi=1;vide();const w=dit('Envoi en cours…');log.scrollTop=log.scrollHeight;
 try{const b={_subject:(d.urgent?'URGENT, ':'')+'Demande de '+d.prenom+' '+d.nom+' : '+(d.besoin||'Autre'),nom:d.nom,prenom:d.prenom,adresse:d.rue,commune:d.lieu.v,telephone:d.tel,besoin:d.besoin||'Autre',message:fiche(),origine:'Assistant du site',_gotcha:''};if(d.mail.includes('@'))b.email=d.mail;
  const r=await fetch('https://formspree.io/f/xyzrndwa',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(b)});if(!r.ok)throw 0;
  w.textContent='C’est envoyé, merci '+d.prenom+' ! Vous pouvez souffler : Julien a tout ce qu’il lui faut, et il vous répondra lui-même.';try{window.compte&&window.compte('demande')}catch(_){}attend('fini','Une question ?');choix([['Faire une autre demande',debut,'s']])}
 catch(_){envoi=0;w.textContent='Mince, l’envoi n’a pas marché. Rassurez-vous, rien n’est perdu : réessayez, ou passez par WhatsApp ou SMS.';choix([['Réessayer',envoyer,'f'],...PAR(),['Appeler','tel:+33646664222']])}
 log.scrollTop=log.scrollHeight}
// ---------- Les réponses aux questions ----------
const reprise=()=>{if(etape==='recap'||etape==='fini')return;if(etape==='souci'||!(d.souci||d.sujet)){dit('Et vous, quel est votre souci ?');attend('souci','Mon volet ne descend plus…');return choix(LISTE)}if(corrige)return dit('Revenons à votre correction : écrivez votre réponse.');if(etape==='detail')return precise();if(etape==='confirme')return dit('Alors, ai-je bien compris votre souci ?');d.muet=1;suite()};
const rep=(...t)=>()=>{t.forEach(x=>dit(typeof x==='function'?x():x));reprise()};
function prix(){dit('Une heure de dépannage, déplacement compris, en semaine :\nAutour de Kembs et Saint-Louis : '+P1+' TTC\nMulhouse et Sundgau : '+P2+' TTC\nLes pièces sont en plus, toujours sur devis.');dit('Juste un objet à poser à Kembs ? Le Petit Coup de Main est à 98 € TTC pour 30 minutes maximum.');reprise()}
function abo(){dit('L’abonnement est pour les syndics, les agences et les logements Airbnb : 40 € HT par mois et par logement (48 € TTC). Il comprend deux contrôles par an et la priorité en cas de panne, avec un engagement de 12 mois.\nPour une maison, pas d’abonnement : je viens à la demande, au tarif du dépannage.');if(etape!=='souci')return reprise();choix([['La maison m’intéresse',()=>choisi('abo'),'f'],['Je gère des logements',()=>choisi('pro')],lien('Voir les détails','abonnement-entretien'),['Autre question',debut,'s']])}
const DANGER=[[/(enfant|bebe|\bfils\b|\bfille\b|grand.?mere|personne agee).{0,40}(enferme|coince|bloque)|(enferme|coince|bloque).{0,25}(enfant|bebe|\bfils\b|\bfille\b)/,()=>{dit('Si quelqu’un est enfermé et risque quelque chose, appelez tout de suite le 18 ou le 112. Restez près de la porte et parlez-lui, votre voix le rassure.','al');choix([['Appeler le 112','tel:112','f'],['Appeler Julien','tel:+33646664222'],['Autre question',debut,'s']]);return 0}],[/\bgaz\b|fumee|incendie|\bau feu\b|electrocut|etincelle/,()=>{dit('S’il y a un danger, sortez et appelez le 18 ou le 112. N’attendez pas la réponse de Julien.','al');choix([['Appeler le 112','tel:112','f'],['Autre question',debut,'s']]);return 0}],[/cambriol|effraction/,()=>{dit('Appelez d’abord le 17 et ne touchez à rien. Julien peut ensuite s’occuper de la porte.','al');return 1}]];
const INFOS=[
[/photo|image|video/,()=>{dit('Oui, une photo aide beaucoup ! Envoyez-la à Julien sur WhatsApp, Messenger ou par SMS, au '+TEL+'.');reprise()}],
[/parler a (julien|quelqu|un humain|une personne)|un vrai|un conseiller|rappel/,()=>{dit('Bien sûr. Vous pouvez appeler Julien au '+TEL+'. Ou laissez-moi vos coordonnées, je lui transmets tout.');reprise()}],
[/devis.{0,12}(gratuit|payant)|(gratuit|payant).{0,12}devis/,()=>{dit('Le devis est compris dans le déplacement : '+ttc(T.zone1)+' TTC autour de Kembs, '+ttc(T.zone2)+' TTC vers Mulhouse ou le Sundgau. Cette somme reste due si vous refusez ensuite le devis.');reprise()}],
[/garanti|assur(ance|e)\b|decennale/,()=>{dit('Très bonne question. Julien vous répondra précisément : je l’ajoute à votre demande.');if(d.souci)d.souci+=' (question sur l’assurance ou la garantie)';else d.plus='question sur l’assurance ou la garantie';reprise()}],
[/\bnul\b|\bnulle\b|comprend(s|ez)? rien|\bbete\b|idiot|inutile/,()=>{dit('Pardon, je fais de mon mieux et j’apprends encore. Si vous préférez, appelez directement Julien au '+TEL+'.');reprise()}],
[/\bnuit|dimanche|ferie|week|samedi/,rep('Julien travaille du lundi au vendredi de 8 h à 19 h, et le samedi de 9 h à 17 h, avec 25 % de plus sur la main-d’œuvre.\nLa nuit, le dimanche et les jours fériés : seulement pour une urgence d’accès, après accord au téléphone, avec 50 % de plus.')],
[/horaire|ouvrez|etes ouvert|\bquand\b|delai|disponib|\blibre|rendez.vous/,()=>{dit('Julien travaille du lundi au vendredi de 8 h à 19 h, et le samedi de 9 h à 17 h. Pour une date, il regarde son planning et vous répond.');if(R.ouverture)dit(R.ouverture,'al');reprise()}],
[/cheque|\bcarte\b|especes|virement|payer|paiement/,rep('Vous pouvez régler par carte bancaire, virement instantané ou espèces, dans la limite légale. Les chèques ne sont pas acceptés.')],
[/devis|estimation/,rep('Vous avez toujours un devis écrit avant les travaux. Avec une photo, Julien peut déjà vous donner une estimation.')],
[/deplacement/,rep(()=>'Le déplacement et le diagnostic coûtent '+ttc(T.zone1)+' TTC autour de Kembs et '+ttc(T.zone2)+' TTC vers Mulhouse ou le Sundgau. Ils restent dus si vous refusez ensuite le devis.')],
[/prix|tarif|\bcoute|combien|\bcher\b/,prix],
[/vous venez|vous deplacez|quelle zone|quel secteur|quelles? (ville|commune)/,rep('Julien vient à Kembs, Saint-Louis, Huningue, Sierentz, Bartenheim, Blotzheim, Mulhouse et dans le Sundgau.')],
[/qui (es|etes)|robot|humain|experience/,rep('Je suis l’assistant automatique du site. Julien, lui, est un vrai artisan : 26 ans dans la maintenance à l’EuroAirport Bâle-Mulhouse. C’est lui qui vous répondra et qui viendra.')],
[/(votre|le|quel) (numero|telephone|mail|adresse)|joindre|contacter/,rep('Téléphone : '+TEL+'\nE-mail : contact@lecoupdemain-services.fr')]];
const TYPES=()=>choix([['Une porte, une serrure','serrure'],['Un volet roulant','volet'],['De la plomberie','fuite'],['Un petit travail','poser'],['Une salle de bain','bain'],['Autre chose','']].map(([x,k])=>[x,()=>k?choisi(k):(d.besoin='Autre',d.sujet='autre',suite())]));
function regarde(){const n=corrige1(N(d.souci||'')),o=objets(n).filter(x=>x[2]===d.sujet);d.obj=o[0]||null;d.pan=panne(n);d.obj2=/ et /.test(n)&&objets(n).find(x=>x[2]!==d.sujet&&x[2]!=='hors')||null;if(d.pan&&/perdu|clecasse/.test(d.pan[2]))d.obj=OBJETS.find(x=>x[3]==='cle');if(d.pan&&d.pan[2]==='froid'&&!d.obj)d.obj=OBJETS.find(x=>x[3]==='chauffe');d.cle=d.obj?d.obj[3]:''}
function resume(s){const o=d.obj,p=d.pan;let x;if(o&&!['pro','abo','bain'].includes(s)){x='il s’agit '+du(o[1]);if(d.obj2)x+=' et '+du(d.obj2[1]);if(p)x+=', '+(p[2]==='fuite'&&o[3]==='degat'?'et ça continue de couler':p[1])}else x='c’est '+SUJETS[s].t;return'Si je comprends bien, '+x+'.'+(d.lieu?' Vous êtes à '+d.lieu.v+'.':'')+(d.urgent?' Et c’est urgent.':'')+' C’est bien ça ?'}
function souci(t,n){const s=sujet(n),q=INFOS.find(([r])=>r.test(n)),qst=/\?|^(combien|quand|est ce|quel|vous )/.test(n),prx=/combien|prix|tarif|coute/.test(n);
 if(!N(t).replace(/[^a-z]/g,'')||/^(bonjour|salut|bonsoir|hello|coucou)[ !.,]*(julien|madame|monsieur|a tous)?[ !.]*$/.test(n)){if(!d.salut){d.salut=1;dit('Bonjour !')}dit('Qu’est-ce qui ne va pas chez vous ?');attend('souci','Mon volet ne descend plus…');return choix(LISTE)}
 if(/^(merci.*|ok|d accord|au revoir)[ !.]*$/.test(n)){dit('Avec plaisir. Prenez soin de vous !');return vide()}
 if(q&&(!s||(qst&&!prx)))return q[1]();
 if(s==='abo'&&!/souscri|voudrais|veux|m interesse|prendre/.test(n))return abo();
 d.souci=t;
 if(s){d.sujet=s;d.besoin=SUJETS[s].b;regarde();coeur();dit(resume(s));attend('confirme');return choix([['Oui',precise],['Non, autre chose',autre]])}
 if(/panique|stress|\bpeur|marre|\bgalere|desesper|pleure|au secours|aidez|\bhelp\b|\bseule?\b/.test(n)){d.coeur=1;dit('Je comprends, et vous avez bien fait de me parler. Respirez, on va avancer pas à pas, ensemble.');dit('C’est plutôt pour…')}
 else dit('Pas d’inquiétude, on va y arriver. Pour être sûr de bien comprendre, c’est plutôt pour…');attend('type');TYPES()}
function autre(){d.sujet=d.besoin='';dit('Pardon, j’ai mal compris ! C’est plutôt pour…');attend('type');TYPES()}
function traite(t){const n=N(t);
 const nd=n.replace(/detecteurs?( de| a)? fumee/,'');for(const[r,g]of DANGER)if(r.test(nd)){if(!g())return;break}
 // Une question posée au milieu : il répond, puis il reprend où il en était
 if(!['souci','confirme','mail','recap','fini'].includes(etape)&&/\?|^(combien|quand|c est combien|vous )/.test(n)){const q=INFOS.find(([r])=>r.test(n));if(q)return q[1]()}
 let reste=t;if(!['nom','famille','rue','lieu'].includes(etape)){reste=lire(t);saluer()}
 switch(etape){
 case'souci':return souci(reste,N(reste));
 case'coord':return suite();
 case'resouci':{d.souci=t;d.detail='';const s=sujet(n);if(s){d.sujet=s;d.besoin=SUJETS[s].b}return suite()}
 case'confirme':if(/^(oui|ouais|exact|c est ca|yes|ok|tout a fait|voila)/.test(n))return precise();if(/^non?\b/.test(n)&&n.length<9)return autre();return souci(t.replace(/^non[, ]*/i,''),n);
 case'type':{const s=sujet(n);if(s)return choisi(s);d.besoin='Autre';d.sujet='autre';d.detail=t;return suite()}
 case'detail':return detail(reste||t);
 case'lieu':if(n.replace(/[^a-z]/g,'').length<2&&!/\d{5}/.test(n))return dit('Écrivez le nom de votre commune, par exemple Sierentz.');return commune(t.replace(/^\s*(je suis|j['’]habite|c['’]est)?\s*(à|a|en|au)\s+/i,''));
 case'nom':{const m=t.match(PRESENTE),w=(m?m[1]:t.replace(/^(bonjour|je suis|c['’]est)[\s,]+/i,'')).replace(CIVIL,'').trim().split(/\s+/);if(!/[A-Za-zÀ-ÿ]{2}/.test(w[0])||/\d/.test(t)||w.length>6)return dit('Écrivez votre prénom, puis votre nom. Par exemple : Marie Martin.');d.prenom=cap(w.shift());d.nom=cap(w.join(' '));saluer();if(d.nom)return suite();dit('Et votre nom de famille ?');return attend('famille','Votre nom','text','family-name')}
 case'famille':if(!/[A-Za-zÀ-ÿ]{2}/.test(t)||/\d/.test(t))return dit('Écrivez votre nom de famille, s’il vous plaît.');d.nom=cap(t.replace(CIVIL,''));return suite();
 case'rue':if(!/[a-zA-ZÀ-ÿ]{3}/.test(t)||!/\d|lieu.?dit|r[ée]sidence|ferme/i.test(t))return dit('Il me faut le numéro et la rue, par exemple : 12 rue du Rhin.');d.rue=t;return suite();
 case'tel':{const x=tel(t);if(!x)return dit('Oups, il manque un bout du numéro. Écrivez-le en entier, par exemple 06 12 34 56 78.');d.tel=x;return suite()}
 case'mail':{if(/^(non|aucun|pas d|je n ai pas|j en ai pas)/.test(n)){d.mail='aucun';return suite()}const x=mail(t);if(!x)return dit('Oups, il manque un morceau de l’adresse. Elle doit ressembler à vous@exemple.fr.');d.mail=x;return suite()}
 case'recap':{if(/^(oui|ok|envoy|c est bon|parfait)/.test(n))return envoyer();const q=INFOS.find(([r])=>r.test(n));if(q)q[1]();else dit('Choisissez « Envoyer à Julien », ou « Corriger » pour changer quelque chose.');return recap()}
 case'fini':{const q=INFOS.find(([r])=>r.test(n));if(q)return q[1]();if(/^(merci|ok|au revoir|super|parfait)/.test(n))return dit('Avec plaisir. Prenez soin de vous, et à bientôt !');const{prenom,nom,rue,lieu:l,tel:a,mail:b}=d;d={prenom,nom,rue,lieu:l,tel:a,mail:b,salut:1};envoi=0;return souci(t,n)}}}
f.onsubmit=e=>{e.preventDefault();const t=champ.value.trim();if(!t)return;champ.value='';const p=dit(t,'v');traite(t);if(fin){fin=0;log.scrollTop=log.scrollHeight}else bas(p)};
function ouvrir(){cacheBulle();box.hidden=false;bt.hidden=true;if(!log.children.length){dit('Bonjour ! Je suis l’assistant automatique de Julien.');debut()}if(matchMedia('(min-width:901px)').matches)champ.focus({preventScroll:true});else x.focus()}
function fermer(){box.hidden=true;bt.hidden=false;bt.focus({preventScroll:true})}
bt.onclick=ouvrir;x.onclick=fermer;box.addEventListener('keydown',e=>{if(e.key==='Escape')fermer()});
log.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.href.split('#')[0]===location.href.split('#')[0])fermer()});
// Le petit mot de bienvenue : une seule fois par visite, et jamais pendant que le visiteur écrit
const MOTS_=[[/serrur/,'Un souci de porte ou de serrure ?'],[/volet/,'Votre volet fait des siennes ?'],[/plomb/,'Une fuite ? Pas de panique.'],[/travaux/,'Une petite chose à poser ?'],[/abonnement/,'Une question sur l’abonnement ?'],[/syndic|airbnb/,'Vous gérez des logements ?'],[/bain/,'Une idée pour votre salle de bain ?']];
const mot=(MOTS_.find(([r])=>r.test(location.pathname))||[0,'Bonjour ! Un souci à la maison ?'])[1];
const bulle=el('div',{id:'as-u',hidden:true},el('button',{type:'button',className:'as-dit'},el('b',{textContent:mot}),'Écrivez-moi, je vous aide.'),el('button',{type:'button',className:'as-non','aria-label':'Fermer ce message',textContent:'×'}));
bt.after(bulle);
function cacheBulle(){bulle.hidden=true}
bulle.firstChild.onclick=ouvrir;bulle.lastChild.onclick=()=>{cacheBulle();vue(1)};
const vue=v=>{try{if(v)sessionStorage.setItem('as-vu','1');return sessionStorage.getItem('as-vu')}catch(_){return 0}};
const salue=()=>{const a=bt.querySelector('.as-av');a.classList.remove('as-salut');void a.offsetWidth;a.classList.add('as-salut')};
const pret=()=>!bt.hidden&&getComputedStyle(bt).visibility==='visible'&&!document.hidden&&!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName);
let secondes=0,fois=0;
const horloge=setInterval(()=>{if(!pret()){if(getComputedStyle(bt).visibility!=='visible')cacheBulle();return}secondes++;
 if(secondes===4||secondes===35){salue();fois++;if(fois===1&&!vue()){vue(1);bulle.hidden=false;setTimeout(cacheBulle,10000)}}
 if(secondes>35)clearInterval(horloge)},1000);
bt.addEventListener('pointerenter',salue);
})();
