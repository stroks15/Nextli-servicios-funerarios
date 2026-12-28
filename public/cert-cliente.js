/* NEXTLI · Certificado de defunción cliente
   Experiencia pantalla completa dentro de la misma página/app instalada (PWA).
   No abre pestañas externas para el flujo; solo WhatsApp al final si el cliente lo elige.
   Config opcional: window.NEXTLI_CERT_CLIENTE = { imgBase, sealSrc, waNumber, prefill() } */
(function(){
'use strict';
var CFG=window.NEXTLI_CERT_CLIENTE||{};
var IMG=CFG.imgBase||'/images/mascotas/';
var LOGO=CFG.logoSrc||'/images/nextli-logo.png';
var WA=CFG.waNumber||(window.NEXTLI_CONFIG&&window.NEXTLI_CONFIG.WA_NUMBER)||'525521889698';
var FILES='perro__akita__atigrado perro__akita__blanco perro__akita__cafe perro__akita__cafe_blanco perro__akita__plata perro__akita__rojo perro__akita__sesamo perro__basset_hound__cafe_blanco perro__basset_hound__limon_blanco perro__basset_hound__rojo_blanco perro__basset_hound__tricolor perro__beagle__cafe_blanco perro__beagle__chocolate_blanco perro__beagle__limon_blanco perro__beagle__tricolor perro__border_collie__azul_merle perro__border_collie__cafe_blanco perro__border_collie__chocolate_blanco perro__border_collie__negro_blanco perro__border_collie__rojo_merle perro__border_collie__sable_blanco perro__border_collie__tricolor perro__boxer__atigrado perro__boxer__blanco perro__boxer__cafe perro__boxer__cafe_blanco perro__boxer__leonado perro__bulldog_frances__atigrado perro__bulldog_frances__atigrado_blanco perro__bulldog_frances__beige perro__bulldog_frances__beige_blanco perro__bulldog_frances__blanco_negro perro__bulldog_frances__crema perro__bulldog_frances__leonado perro__bulldog_frances__negro perro__bulldog_ingles__atigrado perro__bulldog_ingles__blanco perro__bulldog_ingles__blanco_rojo perro__bulldog_ingles__cafe perro__bulldog_ingles__cafe_blanco perro__bulldog_ingles__leonado perro__bulldog_ingles__rojo perro__chihuahua__atigrado perro__chihuahua__azul perro__chihuahua__blanco perro__chihuahua__cafe perro__chihuahua__cafe_blanco perro__chihuahua__chocolate perro__chihuahua__crema perro__chihuahua__lila perro__chihuahua__miel perro__chihuahua__miel_blanco perro__chihuahua__miel_solido perro__chihuahua__negro perro__chihuahua__negro_fuego perro__chihuahua__rojo perro__chow_chow__azul perro__chow_chow__blanco perro__chow_chow__cafe perro__chow_chow__canela perro__chow_chow__negro perro__chow_chow__rojo perro__cocker_spaniel__chocolate perro__cocker_spaniel__dorado perro__cocker_spaniel__negro perro__cocker_spaniel__negro_fuego perro__cocker_spaniel__ruano_azul perro__cocker_spaniel__ruano_naranja perro__corgi__cafe_blanco perro__corgi__leonado_blanco perro__corgi__rojo_blanco perro__corgi__sable_blanco perro__corgi__tricolor perro__dalmata__blanco_higado perro__dalmata__blanco_negro perro__doberman__azul_fuego perro__doberman__cafe_fuego perro__doberman__isabela_fuego perro__doberman__negro_fuego perro__doberman__rojo_fuego perro__golden_retriever__crema perro__golden_retriever__dorado perro__golden_retriever__dorado_claro perro__golden_retriever__dorado_oscuro perro__gran_danes__arlequin perro__gran_danes__atigrado perro__gran_danes__azul perro__gran_danes__cafe perro__gran_danes__gris perro__gran_danes__leonado perro__gran_danes__mantle perro__gran_danes__negro perro__husky_siberiano__aguti_blanco perro__husky_siberiano__blanco perro__husky_siberiano__cafe_blanco perro__husky_siberiano__gris_blanco perro__husky_siberiano__negro_blanco perro__husky_siberiano__rojo_blanco perro__labrador__amarillo perro__labrador__amarillo_claro perro__labrador__chocolate perro__labrador__dorado perro__labrador__negro perro__labrador__rojo_zorro perro__maltes__blanco perro__maltes__crema perro__maltes__marfil perro__pastor_aleman__bicolor perro__pastor_aleman__cafe perro__pastor_aleman__gris_lobo perro__pastor_aleman__negro perro__pastor_aleman__negro_cafe perro__pastor_aleman__negro_fuego perro__pastor_aleman__negro_solido perro__pastor_aleman__sable perro__pastor_belga__cafe_negro perro__pastor_belga__leonado_laekenois perro__pastor_belga__leonado_malinois perro__pastor_belga__leonado_tervueren perro__pastor_belga__negro perro__pastor_belga__negro_groenendael perro__pitbull__atigrado perro__pitbull__azul perro__pitbull__blanco perro__pitbull__blanco_negro perro__pitbull__cafe perro__pitbull__cafe_blanco perro__pitbull__gris perro__pitbull__leonado perro__pitbull__negro perro__pitbull__rojo perro__pomerania__beaver perro__pomerania__blanco perro__pomerania__chocolate perro__pomerania__crema perro__pomerania__naranja perro__pomerania__negro perro__pomerania__particolor perro__pomerania__sable_naranja perro__poodle__albaricoque perro__poodle__blanco perro__poodle__cafe perro__poodle__crema perro__poodle__gris perro__poodle__negro perro__poodle__plata perro__poodle__rojo perro__pug__albaricoque perro__pug__beige perro__pug__cafe perro__pug__negro perro__pug__plata perro__rottweiler__negro_fuego perro__salchicha__arlequin perro__salchicha__atigrado perro__salchicha__cafe perro__salchicha__chocolate_fuego perro__salchicha__crema perro__salchicha__jabali perro__salchicha__negro perro__salchicha__negro_fuego perro__salchicha__rojo perro__samoyedo__blanco perro__samoyedo__crema perro__schnauzer_miniatura__blanco perro__schnauzer_miniatura__gris perro__schnauzer_miniatura__negro perro__schnauzer_miniatura__negro_plata perro__schnauzer_miniatura__negro_solido perro__schnauzer_miniatura__sal_pimienta perro__shih_tzu__atigrado_blanco perro__shih_tzu__blanco_cafe perro__shih_tzu__dorado_blanco perro__shih_tzu__higado perro__shih_tzu__negro perro__shih_tzu__negro_blanco perro__shih_tzu__negro_solido perro__shih_tzu__plata_blanco perro__weimaraner__gris perro__weimaraner__gris_azulado perro__weimaraner__gris_plata perro__xoloitzcuintli__bronce perro__xoloitzcuintli__cafe perro__xoloitzcuintli__gris perro__xoloitzcuintli__negro perro__xoloitzcuintli__pizarra perro__xoloitzcuintli__rojizo perro__yorkshire_terrier__azul_acero_dorado perro__yorkshire_terrier__azul_dorado perro__yorkshire_terrier__gris_dorado perro__yorkshire_terrier__negro_dorado perro__yorkshire_terrier__negro_tostado gato__bengala__cafe gato__bengala__dorado gato__blanco gato__blanco_negro gato__britanico__blanco gato__britanico__gris gato__cafe gato__calico_tricolor gato__gris_atigrado gato__maine_coon__cafe gato__maine_coon__gris gato__naranja_atigrado gato__negro gato__persa__blanco gato__persa__gris gato__persa__naranja gato__persa__negro gato__ragdoll__blanco gato__ragdoll__blanco_cafe gato__siames__blanco gato__siames__crema_cafe gato__siames__gris gato__sphynx__blanco gato__sphynx__gris gato__sphynx__rosa conejo__blanco conejo__blanco_negro conejo__cafe conejo__cafe_blanco conejo__gris conejo__gris_blanco conejo__lop_cafe conejo__naranja conejo__negro cuyo__blanco cuyo__cafe cuyo__cafe_blanco cuyo__negro cuyo__tricolor chinchilla__blanco chinchilla__gris hamster__blanco hamster__cafe hamster__dorado rata__blanca rata__gris agapornis__azul agapornis__verde cacatua__blanco canario__amarillo canario__blanco canario__naranja guacamaya__rojo loro__verde ninfa__amarillo ninfa__gris periquito__amarillo periquito__australiano__amarillo periquito__australiano__azul periquito__australiano__verde pez__betta__azul pez__betta__blanco pez__betta__rojo pez__dorado__blanco pez__dorado__naranja pez__guppy__naranja ajolote__blanco ajolote__negro ajolote__rosa camaleon__verde erizo__blanco erizo__cafe_blanco gallina__blanca gecko__leopardo__amarillo huron__blanco huron__cafe_blanco huron__negro iguana__verde pato__blanco serpiente__maiz__naranja tortuga__cafe tortuga__orejas_rojas tortuga__verde'.split(' ');
var KIND={perro:'perro',gato:'gato',periquito:'ave',agapornis:'ave',cacatua:'ave',canario:'ave',guacamaya:'ave',loro:'ave',ninfa:'ave',pez:'pez'};
var LABEL={akita:'Akita',basset_hound:'Basset Hound',beagle:'Beagle',border_collie:'Border Collie',boxer:'Bóxer',bulldog_frances:'Bulldog francés',bulldog_ingles:'Bulldog inglés',chihuahua:'Chihuahua',chow_chow:'Chow Chow',cocker_spaniel:'Cocker Spaniel',corgi:'Corgi',dalmata:'Dálmata',doberman:'Dóberman',golden_retriever:'Golden Retriever',gran_danes:'Gran danés',husky_siberiano:'Husky siberiano',labrador:'Labrador',maltes:'Maltés',pastor_aleman:'Pastor alemán',pastor_belga:'Pastor belga',pitbull:'Pitbull',pomerania:'Pomerania',poodle:'Poodle',pug:'Pug',rottweiler:'Rottweiler',salchicha:'Salchicha',samoyedo:'Samoyedo',schnauzer_miniatura:'Schnauzer miniatura',shih_tzu:'Shih Tzu',weimaraner:'Weimaraner',xoloitzcuintli:'Xoloitzcuintli',yorkshire_terrier:'Yorkshire Terrier',bengala:'Bengala',britanico:'Británico',maine_coon:'Maine Coon',persa:'Persa',ragdoll:'Ragdoll',siames:'Siamés',sphynx:'Sphynx'};
var ANIMALS=FILES.map(function(f){var p=f.split('__');var breed='',color='';if(p.length>=3){breed=p[1];color=p.slice(2).join('_')}else color=p[1]||'';return{file:f+'.png',animal:p[0],breed:breed,color:color,cat:KIND[p[0]]||'otro'}});
function lab(k){return LABEL[k]||String(k||'').replace(/_/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase()})}
function colLab(s){return String(s||'').replace(/_/g,' ').replace(/\bcafe\b/g,'café').replace(/\b\w/g,function(c){return c.toUpperCase()})}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var D={name:'',species:'',breedKey:'',breed:'',custom:'',color:'',colorOther:'',animalFile:'',age:'',date:'',owner:'',cremation:'Individual',phrase:''};
var STEPS=['formulario','vet','nip','servicio','certificado'];
var step=0,open=false,depth=0,suppressPop=false,certCanvas=null,root=null,nipOk=false;
var CSS='.ncc{position:fixed;inset:0;z-index:12000;background:var(--cream,#FBF7EE);overflow:auto;font-family:Poppins,sans-serif;color:var(--ink,#241F14)}'
+'.ncc-topbar{position:sticky;top:0;z-index:5;background:rgba(11,25,44,.96);backdrop-filter:blur(12px);border-bottom:1px solid rgba(212,175,55,.2)}'
+'.ncc-topbar-in{max-width:1180px;margin:auto;padding:6px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px}'
+'.ncc-brand{display:flex;align-items:center;gap:8px;color:#f3efe1;line-height:1}.ncc-brand img{width:34px;height:34px;object-fit:contain;display:block}'
+'.ncc-brand strong{font-family:"Playfair Display",serif;font-size:20px;letter-spacing:.06em}'
+'.ncc-pill{border:1px solid rgba(231,206,131,.45);background:transparent;color:#f3efe1;border-radius:999px;padding:10px 14px;font:600 11px Poppins,sans-serif;white-space:nowrap}'
+'.ncc-x{width:34px;height:34px;flex:none;border-radius:50%;border:1px solid rgba(231,206,131,.45);background:transparent;color:#f3efe1;font-size:18px;cursor:pointer}'
+'.ncc-page{padding:28px 12px 50px}.ncc-wrap{max-width:760px;margin:auto}'
+'.ncc-card{background:rgba(255,255,255,.9);border:1px solid rgba(11,25,44,.09);box-shadow:0 18px 55px rgba(11,25,44,.13);border-radius:22px;padding:18px}'
+'.ncc-eyebrow{font-size:12.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold-dim,#8d783c);font-weight:600;margin:0}'
+'.ncc h1,.ncc-title{font-family:"Playfair Display",serif;font-size:24px;color:var(--navy,#0B192C);margin:6px 0 6px;font-weight:600}'
+'.ncc-note{background:#fff;border-left:3px solid var(--gold,#D4AF37);border-radius:8px;padding:14px 16px;font-size:13.8px;color:var(--ink-soft,#5b5646);margin:16px 0 26px;line-height:1.65}'
+'.ncc-sec{font-family:"Playfair Display",serif;font-size:19px;color:var(--navy,#0B192C);margin:26px 0 4px}'
+'.ncc-field{margin:12px 0}.ncc-field label{display:block;font-size:13px;font-weight:600;color:var(--navy,#0B192C);margin-bottom:6px}'
+'.ncc-field .req{font-size:11px;color:#766d5b;font-weight:400}'
+'.ncc-inp{width:100%;box-sizing:border-box;border:1px solid #d7d1c2;border-radius:11px;padding:12px 13px;background:#fff;color:var(--ink,#241F14);font:400 14px Poppins,sans-serif}'
+'.ncc-inp:focus{outline:2px solid var(--gold,#D4AF37);outline-offset:1px;border-color:var(--gold,#D4AF37)}'
+'textarea.ncc-inp{min-height:100px;resize:vertical}'
+'.ncc-farewell textarea{width:100%;box-sizing:border-box;min-height:96px;padding:14px 16px;border-radius:10px;border:1px solid #d8cfae;background:#fff;font-family:"Playfair Display",serif;font-style:italic;font-size:15.5px;color:var(--ink,#241F14);line-height:1.65;resize:vertical}'
+'.ncc-thumb{display:flex;align-items:center;gap:10px;margin-top:10px;padding:8px 10px;border:1px solid #e6e0d5;border-radius:12px;background:#fffdf8;color:#17263a;font-weight:600;font-size:14px}'
+'.ncc-thumb img{width:58px;height:58px;object-fit:contain;border-radius:9px;background:#f7f4ed}'
+'.ncc-colors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:12px}'
+'.ncc-color{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:0;min-height:108px;padding:8px 6px;border:1px solid #ddd8ce;border-radius:13px;background:#fff;color:#17263a;font:600 12px/1.3 Poppins,sans-serif;cursor:pointer}'
+'.ncc-color img{width:72px;height:68px;max-width:100%;object-fit:contain}'
+'.ncc-color.sel{border:2px solid #a88b43;background:#fff8e5;box-shadow:0 0 0 2px rgba(168,139,67,.14)}'
+'.ncc-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:15px 28px;border-radius:999px;font-size:15px;font-weight:600;border:1px solid transparent;cursor:pointer;font-family:Poppins,sans-serif;min-height:44px}'
+'.ncc-dark{background:var(--navy,#0B192C);color:var(--on-navy,#F3EFE1)}.ncc-dark:hover{background:var(--navy-3,#152B47)}'
+'.ncc-primary{background:var(--gold,#D4AF37);color:var(--navy,#0B192C);box-shadow:0 10px 30px -8px rgba(212,175,55,.55)}.ncc-primary:hover{background:var(--gold-soft,#E7CE83)}'
+'.ncc-outline{background:transparent;color:var(--navy,#0B192C);border-color:rgba(11,25,44,.25)}.ncc-outline:hover{border-color:var(--gold-dim,#8d783c);color:var(--gold-dim,#8d783c)}'
+'.ncc-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:32px;flex-wrap:wrap}'
+'.ncc-stack{display:flex;flex-direction:column;gap:10px;margin-top:18px}.ncc-stack .ncc-btn{width:100%}'
+'.ncc-option{width:100%;text-align:left;background:#fff;border:1px solid rgba(11,25,44,.12);border-radius:16px;padding:17px;cursor:pointer;font-family:Poppins,sans-serif}'
+'.ncc-option:hover,.ncc-option.sel{border-color:var(--gold,#D4AF37);box-shadow:0 8px 24px rgba(11,25,44,.1)}'
+'.ncc-option h4{margin:0 0 4px;color:var(--navy,#0B192C);font-size:16px;font-family:"Playfair Display",serif}.ncc-option p{margin:0;font-size:13px;color:var(--ink-soft,#5b5646)}'
+'.ncc-err{color:#9b2c2c;min-height:22px;font-size:13.5px;margin-top:12px;line-height:1.55}'
+'.ncc canvas{width:100%;height:auto;display:block;box-shadow:0 10px 30px rgba(11,25,44,.22);border-radius:6px}'
+'.ncc-count{text-align:right;color:var(--ink-soft,#5b5646);font-size:12px;margin-top:5px}'
+'.ncc-modal{position:fixed;inset:0;z-index:12100;background:rgba(8,17,30,.72);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:28px 18px}'
+'.ncc-pop{background:var(--cream,#FBF7EE);border-radius:22px;width:min(560px,100%);box-shadow:0 40px 90px -20px rgba(0,0,0,.55);padding:38px;text-align:center}'
+'.ncc-pop h2{font-family:"Playfair Display",serif;font-size:24px;color:var(--navy,#0B192C);margin:0 0 12px}.ncc-pop p{color:var(--ink-soft,#5b5646);font-size:15px;line-height:1.8;margin:0 0 26px}'
+'.ncc-pop .ncc-btn{width:100%;justify-content:center;margin-top:10px}'
+'.ncc-nip{display:flex;gap:12px;justify-content:center;margin:20px 0 6px}'
+'.ncc-nip input{width:58px;height:68px;text-align:center;font-size:30px;border:1px solid #d7d1c2;border-radius:11px;background:#fff;font-family:Poppins,sans-serif;color:var(--ink,#241F14)}'
+'.ncc-nip input:focus{outline:2px solid var(--gold,#D4AF37);border-color:var(--gold,#D4AF37)}'
+'@media(max-width:620px){.ncc-topbar-in{padding:9px 10px;gap:8px}.ncc-brand strong{font-size:18px}.ncc-pill{font-size:10px;padding:8px 10px;max-width:46vw;overflow:hidden;text-overflow:ellipsis}.ncc-page{padding:20px 8px 38px}.ncc-card{padding:13px;border-radius:18px}.ncc-colors{grid-template-columns:repeat(2,minmax(0,1fr))}.ncc-color img{width:66px;height:62px}.ncc-pop{padding:30px 20px;border-radius:26px}}';
function ensureRoot(){if(root)return;var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 root=document.createElement('div');root.className='ncc';root.style.display='none';root.setAttribute('role','dialog');root.setAttribute('aria-label','Certificado de defunción cliente');document.body.appendChild(root)}
function choices(){var m={},out=[];ANIMALS.forEach(function(a){if(a.cat!==D.species)return;var k=a.animal+'|'+a.breed;if(!m[k]){m[k]=a;out.push(a)}});return out.sort(function(a,b){return lab(a.breed||a.animal).localeCompare(lab(b.breed||b.animal),'es')})}
function colors(){return ANIMALS.filter(function(a){return a.animal+'|'+a.breed===D.breedKey})}
function animalImg(){if(D.animalFile)return D.animalFile;var c=colors();if(c.length)return c[0].file;var g=ANIMALS.filter(function(a){return a.cat===D.species})[0];return g?g.file:''}
function nm(){return D.name||'tu compañero'}
function head(){return '<div class="ncc-head"><button class="ncc-back" data-ncc="back" aria-label="Atrás">‹</button><span class="ncc-step">Paso '+(step+1)+' de '+STEPS.length+'</span><span style="width:44px"></span></div>'}
function formHtml(){
 var ch=choices(),cols=colors(),img=animalImg();
 var spOpts=[['','Selecciona…'],['perro','Perro'],['gato','Gato'],['ave','Ave'],['pez','Pez'],['otro','Otros animales']];
 return '<p class="ncc-eyebrow">Certificado de defunción</p><h3 class="ncc-title">Cuéntanos sobre tu compañero</h3>'
 +'<p class="ncc-note">Sabemos que duele perderlo. Llena este formulario con calma, en compañía de nuestro equipo: con estos datos honraremos su vida en su certificado de defunción, igual que en el servicio de cremación individual.</p>'
 +'<div class="ncc-field"><label>Especie <span class="req">* obligatoria</span></label><select class="ncc-inp" id="nccSpecies">'+spOpts.map(function(x){return '<option value="'+x[0]+'" '+(D.species===x[0]?'selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></div>'
 +(D.species?'<div class="ncc-field"><label>Selecciona el tipo o raza de tu compañero</label><select class="ncc-inp" id="nccBreed"><option value="">Selecciona…</option>'+ch.map(function(a){var k=a.animal+'|'+a.breed;var t=(D.species==='perro'||D.species==='gato')?(a.breed?lab(a.breed):'Sin raza / doméstico'):lab(a.animal)+(a.breed?' · '+lab(a.breed):'');return '<option value="'+k+'" '+(D.breedKey===k?'selected':'')+'>'+t+'</option>'}).join('')+'<option value="__custom__" '+(D.breedKey==='__custom__'?'selected':'')+'>Otro / mestizo / no aparece</option></select>'
   +(img&&D.breed?'<div class="ncc-thumb"><img src="'+IMG+img+'" alt="" onerror="this.parentNode.style.display=\'none\'"><span>'+esc(D.breed)+(D.color?' · '+esc(colLab(D.color)):'')+'</span></div>':'')+'</div>':'')
 +(D.breedKey==='__custom__'?'<div class="ncc-field"><label>¿Qué animal era?</label><input class="ncc-inp" id="nccCustom" value="'+esc(D.custom)+'" placeholder="Escribe el nombre del animal" autocomplete="off"></div>':'')
 +(cols.length?'<div class="ncc-field"><label>Color de su compañero <span class="req">* obligatorio</span></label><div class="ncc-colors">'+cols.map(function(a){return '<button type="button" class="ncc-color '+(D.animalFile===a.file?'sel':'')+'" data-ncc="color" data-f="'+a.file+'" data-c="'+a.color+'"><img src="'+IMG+a.file+'" alt="">'+colLab(a.color)+'</button>'}).join('')+'</div></div>':'')
 +(D.breedKey?'<div class="ncc-field"><label>¿Otro color? Escríbelo <span class="req">(opcional)</span></label><input class="ncc-inp" id="nccColorOther" value="'+esc(D.colorOther)+'" placeholder="Escribe el color" autocomplete="off"></div>':'')
 +'<h4 class="ncc-sec">Sus datos y los tuyos</h4>'
 +'<div class="ncc-field"><label>Nombre de tu compañero(a) <span class="req">* obligatorio</span></label><input class="ncc-inp" id="nccName" value="'+esc(D.name)+'" autocomplete="off"></div>'
 +'<div class="ncc-field"><label>Edad aproximada <span class="req">* obligatoria</span></label><input class="ncc-inp" id="nccAge" value="'+esc(D.age)+'" placeholder="Ej. 10 años" autocomplete="off"></div>'
 +'<div class="ncc-field"><label>Tu nombre <span class="req">* obligatorio</span></label><input class="ncc-inp" id="nccOwner" value="'+esc(D.owner)+'" autocomplete="name"></div>'
 +'<div class="ncc-field"><label>Fecha en que partió <span class="req">* obligatoria</span></label><input class="ncc-inp" type="date" id="nccDate" value="'+esc(D.date)+'"></div>'
 +'<div class="ncc-field ncc-farewell"><label>Mensaje de despedida en el certificado</label><textarea id="nccPhrase" rows="5" maxlength="600" placeholder="Escribe tu mensaje para él o ella, con tus palabras. Puede ser largo: cabrá completo en su certificado.">'+esc(D.phrase)+'</textarea><div class="ncc-count"><span id="nccCount">'+D.phrase.length+'</span>/600</div></div>'
 +'<div class="ncc-err" id="nccErr"></div>'
 +'<div class="ncc-nav"><button class="ncc-btn ncc-outline" data-ncc="close">Atrás</button><button class="ncc-btn ncc-dark" data-ncc="next">Continuar</button></div>'}
function render(){
 var s=STEPS[step],h='',modal='';
 if(s==='formulario')h=formHtml();
 if(s==='vet'){h=formHtml();modal='<div class="ncc-modal"><div class="ncc-pop" role="alertdialog" aria-label="Pasa al médico veterinario"><p class="ncc-eyebrow">Un momento más</p><h2>Por favor pasa al médico veterinario para continuar</h2><p>Gracias por confiar en nosotros en este momento tan difícil. Nuestro médico veterinario revisará los datos de '+esc(nm())+' y creará su certificado contigo.</p><button class="ncc-btn ncc-dark" data-ncc="next">Continuar</button><button class="ncc-btn ncc-outline" data-ncc="back">Volver al formulario</button></div></div>'}
 if(s==='nip')h='<p class="ncc-eyebrow">Certificado de defunción</p><h3 class="ncc-title">Para el médico veterinario</h3><p class="ncc-note">Ingresa tu NIP de trabajador para crear el certificado de '+esc(nm())+'.</p>'
  +'<div class="ncc-nip">'+[0,1,2,3].map(function(i){return '<input id="nccNip'+i+'" inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Dígito '+(i+1)+' del NIP">'}).join('')+'</div>'
  +'<div class="ncc-err" id="nccErr"></div><div class="ncc-nav"><button class="ncc-btn ncc-outline" data-ncc="back">Atrás</button><button class="ncc-btn ncc-dark" data-ncc="nip-next">Continuar</button></div>';
 if(s==='servicio')h='<p class="ncc-eyebrow">Certificado de defunción</p><h3 class="ncc-title">Tipo de servicio realizado</h3><p class="ncc-note">Selecciona el servicio que se realizó para '+esc(nm())+', para que su certificado lo diga exactamente.</p><div style="display:grid;gap:12px">'
  +['Individual','Comunitaria'].map(function(t){return '<button type="button" class="ncc-option '+(D.cremation===t?'sel':'')+'" data-ncc="tipo" data-v="'+t+'"><h4>Cremación '+t+'</h4><p>'+(t==='Individual'?'Su certificado dirá: cremación individual.':'Su certificado dirá: cremación comunitaria.')+'</p></button>'}).join('')+'</div><div class="ncc-nav"><button class="ncc-btn ncc-outline" data-ncc="back">Atrás</button><button class="ncc-btn ncc-dark" data-ncc="next">Continuar</button></div>';
 if(s==='certificado')h='<p class="ncc-eyebrow">Certificado de defunción</p><h3 class="ncc-title">El certificado de '+esc(nm())+'</h3><p class="ncc-note">Así quedará, con sus datos, igual que el certificado del servicio de cremación individual. Puedes descargarlo o enviarlo por WhatsApp.</p><div id="nccCert"><p class="ncc-note">Preparando el certificado…</p></div>'
  +'<div class="ncc-stack"><button class="ncc-btn ncc-primary" data-ncc="dl-digital">Descargar certificado digital</button><button class="ncc-btn ncc-outline" data-ncc="dl-imprimir">Para imprimir (fondo blanco)</button><button class="ncc-btn ncc-outline" data-ncc="wa">Enviar por WhatsApp</button><button class="ncc-btn ncc-outline" data-ncc="close">Terminar y volver</button></div>';
 root.innerHTML='<div class="ncc-topbar"><div class="ncc-topbar-in"><span class="ncc-brand"><img src="'+LOGO+'" alt="NEXTLI" onerror="this.style.display=\'none\'"><strong>NEXTLI</strong></span><span style="display:flex;gap:8px;align-items:center"><span class="ncc-pill">Certificado de defunción</span><button class="ncc-x" data-ncc="close" aria-label="Cerrar">×</button></span></div></div><div class="ncc-page"><div class="ncc-wrap"><div class="ncc-card">'+h+'</div></div></div>'+modal;
 root.scrollTop=0;
 var ph=document.getElementById('nccPhrase');if(ph)ph.oninput=function(){document.getElementById('nccCount').textContent=ph.value.length};
 var sp=document.getElementById('nccSpecies');if(sp)sp.onchange=function(){grab();var v=sp.value;if(D.species!==v){D.species=v;D.breedKey='';D.breed='';D.custom='';D.color='';D.colorOther='';D.animalFile=''}render()};
 var br=document.getElementById('nccBreed');if(br)br.onchange=function(){grab();setBreed(br.value)};
 if(s==='nip'){for(var i=0;i<4;i++){(function(i){var e=document.getElementById('nccNip'+i);e.oninput=function(){e.value=e.value.replace(/\D/g,'').slice(-1);if(e.value&&i<3)document.getElementById('nccNip'+(i+1)).focus()};e.onkeydown=function(ev){if(ev.key==='Backspace'&&!e.value&&i>0)document.getElementById('nccNip'+(i-1)).focus()}})(i)}
  setTimeout(function(){var f=document.getElementById('nccNip0');if(f)f.focus()},80)}
 if(s==='certificado')buildCert();
}
function err(t){var e=document.getElementById('nccErr');if(e){e.textContent=t;e.scrollIntoView({behavior:'smooth',block:'center'})}}
function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
function grab(){if(document.getElementById('nccName')){D.name=val('nccName');D.age=val('nccAge');D.owner=val('nccOwner');D.date=val('nccDate');D.phrase=val('nccPhrase');
 if(document.getElementById('nccCustom'))D.custom=val('nccCustom');
 if(document.getElementById('nccColorOther'))D.colorOther=val('nccColorOther')}}
function collect(){grab();var f=[];
 if(!D.species)f.push('la especie');
 else if(!D.breedKey)f.push('la raza');
 else if(D.breedKey==='__custom__'&&!D.custom)f.push('qué raza o animal era');
 else if(D.breedKey!=='__custom__'&&!D.color&&!D.colorOther)f.push('su color, tocando su imagen');
 if(!D.name)f.push('el nombre de tu compañero');
 if(!D.age)f.push('su edad');
 if(!D.owner)f.push('el nombre del propietario');
 if(!D.date)f.push('la fecha de defunción');
 if(f.length){err('Con calma, solo falta: '+f.join(', ')+'.');return false}
 return true}
function go(n){step=n;depth++;history.pushState({ncc:step},'');render()}
function setBreed(k){D.breedKey=k;D.color='';D.colorOther='';D.animalFile='';
 if(k==='__custom__'){D.breed=''}else{var a=ANIMALS.filter(function(x){return x.animal+'|'+x.breed===k})[0];D.breed=a?(a.breed?lab(a.breed):lab(a.animal)):''}render()}
function certData(){return{name:D.name,kind:D.species,otherSpecies:D.custom,breed:D.breed||D.custom||'—',color:D.colorOther||colLab(D.color),imageUrl:animalImg()?IMG+animalImg():'',age:D.age,cremation:D.cremation,owner:D.owner,date:D.date,farewellPhrase:D.phrase,doctor:{name:'Carlos Chávez',title:'M.V.Z'}}}
function buildCert(){var mount=document.getElementById('nccCert');if(!mount)return;
 if(!window.NextliCertificate){mount.innerHTML='<p class="ncc-sub">No se pudo preparar el certificado. Inténtalo de nuevo.</p>';return}
 window.NextliCertificate.render(certData(),{width:2400,fondo:'digital',sealSrc:CFG.sealSrc||undefined}).then(function(cv){certCanvas=cv;mount.innerHTML='';mount.appendChild(cv)}).catch(function(e){console.error(e);mount.innerHTML='<p class="ncc-sub">No se pudo preparar el certificado. Inténtalo de nuevo.</p>'})}
function safeName(x){return String(x||'').replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,'-')||'Cremacion-Nextli'}
function certFile(fondo){var p=fondo==='imprimir'?window.NextliCertificate.render(certData(),{width:2400,fondo:'imprimir',sealSrc:CFG.sealSrc||undefined}):Promise.resolve(certCanvas);
 return p.then(function(cv){return window.NextliCertificate.toPdfBlob(cv,'Certificado de cremacion')}).then(function(blob){return new File([blob],'Certificado-'+safeName(D.name)+'-'+safeName(D.owner)+'-'+fondo+'.pdf',{type:'application/pdf'})})}
function download(fondo){certFile(fondo).then(function(f){var url=URL.createObjectURL(f),a=document.createElement('a');a.href=url;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},60000)}).catch(function(e){console.error(e);alert('No se pudo generar el PDF. Inténtalo de nuevo.')})}
function sendWA(){certFile('digital').then(function(f){
  var text='Hola NEXTLI, llené los datos del certificado de defunción de '+D.name+'.\nPropietario: '+D.owner+'\nFecha de fallecimiento: '+D.date;
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:[f]})){return navigator.share({files:[f],title:'Certificado de '+D.name,text:text})}
  var url=URL.createObjectURL(f),a=document.createElement('a');a.href=url;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},60000);
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text+'\nAdjunto el PDF que se descargó.'),'_blank');
 }).catch(function(e){if(e&&e.name!=='AbortError'){console.error(e);alert('No se pudo compartir el certificado. Descárgalo y compártelo desde tu teléfono.')}})}
function close(){if(!open)return;open=false;root.style.display='none';document.body.style.overflow='';
 if(depth>0){suppressPop=true;var d=depth;depth=0;history.go(-d)}}
window.addEventListener('popstate',function(e){
 if(suppressPop){suppressPop=false;return}
 if(!open)return;
 if(e.state&&typeof e.state.ncc==='number'){step=e.state.ncc;depth=Math.max(0,depth-1);render()}
 else{open=false;root.style.display='none';document.body.style.overflow='';depth=0}});
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-ncc]'):null;if(!b||!open)return;var a=b.getAttribute('data-ncc');
 if(a==='close')close();
 else if(a==='back'){if(step===0)close();else history.back()}
 else if(a==='next'){var s=STEPS[step];
   if(s==='formulario'){if(collect())go(1)}
   else if(s==='vet')go(2);
   else if(s==='servicio')go(4)}
 else if(a==='nip-next'){var nip=[0,1,2,3].map(function(i){return val('nccNip'+i)}).join('');
   if(nip==='1996'){nipOk=true;go(3)}
   else{err('Ese NIP no es correcto. Revisa los 4 dígitos e inténtalo de nuevo.');[0,1,2,3].forEach(function(i){document.getElementById('nccNip'+i).value=''});document.getElementById('nccNip0').focus()}}
 else if(a==='species'){grab();var v=b.getAttribute('data-v');if(D.species!==v){D.species=v;D.breedKey='';D.breed='';D.custom='';D.color='';D.colorOther='';D.animalFile=''}render()}
 else if(a==='color'){grab();D.animalFile=b.getAttribute('data-f');D.color=b.getAttribute('data-c');D.colorOther='';render()}
 else if(a==='tipo'){D.cremation=b.getAttribute('data-v');render()}
 else if(a==='dl-digital')download('digital');
 else if(a==='dl-imprimir')download('imprimir');
 else if(a==='wa')sendWA();
});
window.NextliCertCliente={
 open:function(prefill){ensureRoot();
  var p=prefill||(CFG.prefill?CFG.prefill():null);
  if(p){['name','species','breed','custom','color','colorOther','animalFile','age','date','owner','phrase'].forEach(function(k){if(p[k])D[k]=p[k]});if(p.cremation)D.cremation=p.cremation;
   if(D.species&&D.breed&&!D.breedKey){var m=ANIMALS.filter(function(a){return a.cat===D.species&&(lab(a.breed)===D.breed||a.breed===D.breed)})[0];if(m)D.breedKey=m.animal+'|'+m.breed}}
  open=true;step=0;depth=1;nipOk=false;root.style.display='block';document.body.style.overflow='hidden';
  history.pushState({ncc:0},'');render()},
 close:close,
 _data:function(){return D}
};
})();
