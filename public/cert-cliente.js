/* NEXTLI · Certificado de defunción cliente
   Experiencia pantalla completa dentro de la misma página/app instalada (PWA).
   No abre pestañas externas para el flujo; solo WhatsApp al final si el cliente lo elige.
   Config opcional: window.NEXTLI_CERT_CLIENTE = { imgBase, sealSrc, waNumber, prefill() } */
(function(){
'use strict';
var CFG=window.NEXTLI_CERT_CLIENTE||{};
var IMG=CFG.imgBase||'/images/mascotas/';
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
var CSS='.ncc{position:fixed;inset:0;z-index:12000;background:radial-gradient(120% 60% at 50% -10%,#2a425f 0,#0b192c 55%),linear-gradient(180deg,#0b192c,#f7efdd 130%);overflow:auto;font-family:Georgia,serif;color:#2b2118}'
+'.ncc:before{content:"";position:fixed;inset:0;background:radial-gradient(60% 34% at 85% 6%,rgba(201,164,92,.35),transparent 70%),radial-gradient(50% 30% at 8% 30%,rgba(201,164,92,.18),transparent 70%);pointer-events:none}'
+'.ncc-in{position:relative;max-width:560px;margin:0 auto;padding:18px 16px 48px}'
+'.ncc-top{display:flex;align-items:center;justify-content:space-between;color:#f3efe1;margin-bottom:8px}'
+'.ncc-top b{letter-spacing:.08em}.ncc-x{width:42px;height:42px;border-radius:50%;border:1.5px solid #c9a45c;background:transparent;color:#f3efe1;font-size:22px;cursor:pointer}'
+'.ncc-card{background:#fffdf7;border:1px solid #e3d3ae;border-radius:28px;padding:26px 20px;box-shadow:0 18px 45px rgba(80,55,10,.22);margin-top:26px}'
+'.ncc h1{font-size:31px;line-height:1.12;text-align:center;margin:10px 0 10px;font-weight:500}.ncc h1 em{color:#b98a3e}'
+'.ncc-sub{text-align:center;color:#6d5c48;font-size:16px;line-height:1.55;margin:0 auto 14px;max-width:450px}'
+'.ncc-sec{font-family:Arial,sans-serif;font-weight:700;font-size:13px;letter-spacing:.06em;color:#8a6d35;text-transform:uppercase;margin:24px 0 4px;border-top:1px solid #eee0bd;padding-top:18px}'
+'.ncc-lbl{display:block;font-family:Arial,sans-serif;font-weight:700;font-size:13px;color:#8a6d35;margin:16px 0 7px}'
+'.ncc-inp{width:100%;box-sizing:border-box;padding:15px;border:1.5px solid #d8c28c;border-radius:14px;background:#fff;font-size:17px;font-family:inherit}'
+'.ncc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'
+'.ncc-choice{position:relative;border:1.5px solid #e0cf9f;background:#fff;border-radius:18px;padding:12px 6px;text-align:center;font-family:Arial,sans-serif;font-weight:700;cursor:pointer}'
+'.ncc-choice img{width:72px;height:72px;object-fit:contain;display:block;margin:auto}'
+'.ncc-choice.sel{border:2.5px solid #b98a3e;background:#fbf0d2}'
+'.ncc-animal{text-align:center;margin:10px 0}.ncc-animal img{width:min(250px,72vw);height:230px;object-fit:contain}'
+'.ncc-cap{color:#6d5c48;font-style:italic}'
+'.ncc-colors{display:flex;gap:12px;overflow-x:auto;padding:8px 2px}.ncc-color{flex:0 0 92px;background:none;border:0;text-align:center;font-family:Arial,sans-serif;font-size:13px;cursor:pointer}'
+'.ncc-color img{width:84px;height:84px;object-fit:contain;border-radius:50%;border:2px solid #e0cf9f;background:#fff;padding:4px;box-sizing:border-box}'
+'.ncc-color.sel img{border:4px solid #b98a3e}'
+'.ncc-cta{width:100%;border:0;border-radius:999px;background:#111;color:#e8c877;padding:17px;font-size:18px;margin-top:18px;cursor:pointer;font-family:inherit}'
+'.ncc-ghost{width:100%;border:1.5px solid #b98a3e;background:#fff;color:#5c4517;border-radius:999px;padding:15px;margin-top:10px;font-size:16px;cursor:pointer;font-family:inherit}'
+'.ncc-back{width:44px;height:44px;border-radius:50%;border:1px solid #d8c28c;background:#fff;font-size:22px;color:#8a6d35;cursor:pointer}'
+'.ncc-head{display:flex;align-items:center;justify-content:space-between}.ncc-step{font-family:Arial,sans-serif;font-size:12px;border:1px solid #d8c28c;border-radius:999px;padding:6px 12px;color:#8a6d35}'
+'.ncc-err{color:#9b2c2c;text-align:center;min-height:22px;font-family:Arial,sans-serif;font-size:14.5px;margin-top:12px;line-height:1.5}'
+'.ncc canvas{width:100%;height:auto;display:block;box-shadow:0 10px 30px rgba(0,0,0,.22);border-radius:6px}'
+'.ncc-count{text-align:right;color:#8a6d35;font-family:Arial,sans-serif;font-size:12px;margin-top:5px}'
+'.ncc-modal{position:fixed;inset:0;z-index:12100;background:rgba(8,18,32,.66);display:flex;align-items:center;justify-content:center;padding:20px}'
+'.ncc-pop{background:#fffdf7;border:1.5px solid #c9a45c;border-radius:26px;padding:30px 24px;max-width:420px;width:100%;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35)}'
+'.ncc-pop h2{font-size:25px;line-height:1.25;font-weight:500;margin:8px 0}.ncc-pop p{color:#6d5c48;line-height:1.55}'
+'.ncc-nip{display:flex;gap:12px;justify-content:center;margin:20px 0 6px}'
+'.ncc-nip input{width:58px;height:68px;text-align:center;font-size:30px;border:2px solid #d8c28c;border-radius:16px;background:#fff;font-family:Arial,sans-serif}'
+'.ncc-nip input:focus{outline:none;border-color:#b98a3e;box-shadow:0 0 0 3px rgba(185,138,62,.25)}';
function ensureRoot(){if(root)return;var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 root=document.createElement('div');root.className='ncc';root.style.display='none';root.setAttribute('role','dialog');root.setAttribute('aria-label','Certificado de defunción cliente');document.body.appendChild(root)}
function choices(){var m={},out=[];ANIMALS.forEach(function(a){if(a.cat!==D.species)return;var k=a.animal+'|'+a.breed;if(!m[k]){m[k]=a;out.push(a)}});return out.sort(function(a,b){return lab(a.breed||a.animal).localeCompare(lab(b.breed||b.animal),'es')})}
function colors(){return ANIMALS.filter(function(a){return a.animal+'|'+a.breed===D.breedKey})}
function animalImg(){if(D.animalFile)return D.animalFile;var c=colors();if(c.length)return c[0].file;var g=ANIMALS.filter(function(a){return a.cat===D.species})[0];return g?g.file:''}
function nm(){return D.name||'tu compañero'}
function head(){return '<div class="ncc-head"><button class="ncc-back" data-ncc="back" aria-label="Atrás">‹</button><span class="ncc-step">Paso '+(step+1)+' de '+STEPS.length+'</span><span style="width:44px"></span></div>'}
function formHtml(){
 var sp=[['perro','Perro','perro__chihuahua__crema.png'],['gato','Gato','gato__siames__crema_cafe.png'],['ave','Ave','canario__amarillo.png'],['pez','Pez','pez__betta__azul.png'],['otro','Otro','conejo__blanco.png']];
 var ch=choices(),cols=colors(),img=animalImg();
 return '<h1>Su certificado, <em>con todo tu amor</em></h1><p class="ncc-sub">Sabemos que duele perderlo. Llena este formulario con calma, en compañía de nuestro equipo: con estos datos honraremos su vida en su certificado de defunción.</p>'
 +'<div class="ncc-sec">1 · Su compañero</div>'
 +'<label class="ncc-lbl">Especie</label><div class="ncc-grid">'+sp.map(function(x){return '<button type="button" class="ncc-choice '+(D.species===x[0]?'sel':'')+'" data-ncc="species" data-v="'+x[0]+'"><img src="'+IMG+x[2]+'" alt="">'+x[1]+'</button>'}).join('')+'</div>'
 +(D.species?'<label class="ncc-lbl">Raza</label><select class="ncc-inp" id="nccBreed"><option value="">Elige la raza</option>'+ch.map(function(a){var k=a.animal+'|'+a.breed;var t=(D.species==='perro'||D.species==='gato')?(a.breed?lab(a.breed):'Sin raza / doméstico'):lab(a.animal)+(a.breed?' · '+lab(a.breed):'');return '<option value="'+k+'" '+(D.breedKey===k?'selected':'')+'>'+t+'</option>'}).join('')+'<option value="__custom__" '+(D.breedKey==='__custom__'?'selected':'')+'>Otro / mestizo / no aparece</option></select>':'')
 +(D.breedKey==='__custom__'?'<label class="ncc-lbl">¿Qué raza o animal era?</label><input class="ncc-inp" id="nccCustom" value="'+esc(D.custom)+'" placeholder="Escríbelo aquí">':'')
 +(D.species?'<div class="ncc-animal">'+(img?'<img src="'+IMG+img+'" alt="" onerror="this.style.display=\'none\'">':'')+'<div class="ncc-cap">'+(D.breed?esc(D.breed)+(D.color?' · '+esc(colLab(D.color)):''):'Elige su raza para verlo aquí, tal como saldrá en su certificado')+'</div></div>':'')
 +(cols.length?'<label class="ncc-lbl" style="text-align:center">Color</label><div class="ncc-colors">'+cols.map(function(a){return '<button type="button" class="ncc-color '+(D.animalFile===a.file?'sel':'')+'" data-ncc="color" data-f="'+a.file+'" data-c="'+a.color+'"><img src="'+IMG+a.file+'" alt=""><br>'+colLab(a.color)+'</button>'}).join('')+'</div>':'')
 +(D.breedKey?'<label class="ncc-lbl">¿Otro color? Escríbelo (opcional)</label><input class="ncc-inp" id="nccColorOther" value="'+esc(D.colorOther)+'" placeholder="Otro color">':'')
 +'<div class="ncc-sec">2 · Sus datos</div>'
 +'<label class="ncc-lbl">Nombre del compañero</label><input class="ncc-inp" id="nccName" value="'+esc(D.name)+'" placeholder="Escribe su nombre, tal como te gusta recordarlo">'
 +'<label class="ncc-lbl">Edad</label><input class="ncc-inp" id="nccAge" value="'+esc(D.age)+'" placeholder="Ejemplo: 16 años">'
 +'<label class="ncc-lbl">Propietario / tutor</label><input class="ncc-inp" id="nccOwner" value="'+esc(D.owner)+'" placeholder="Nombre completo de su familia">'
 +'<label class="ncc-lbl">Fecha de defunción</label><input class="ncc-inp" type="date" id="nccDate" value="'+esc(D.date)+'">'
 +'<label class="ncc-lbl">Mensaje de despedida</label><textarea class="ncc-inp" id="nccPhrase" rows="5" maxlength="600" placeholder="Escribe tu mensaje para él o ella, con tus palabras. Puede ser largo: cabrá completo en su certificado.">'+esc(D.phrase)+'</textarea><div class="ncc-count"><span id="nccCount">'+D.phrase.length+'</span>/600</div>'
 +'<div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="next">Continuar →</button>'}
function render(){
 var s=STEPS[step],h='',modal='';
 if(s==='formulario')h=formHtml();
 if(s==='vet'){h=formHtml();modal='<div class="ncc-modal"><div class="ncc-pop" role="alertdialog" aria-label="Pasa al médico veterinario"><div style="font-size:40px">🩺</div><h2>Por favor pasa al médico veterinario para continuar</h2><p>Gracias por confiar en nosotros en este momento tan difícil. Nuestro médico veterinario revisará los datos de '+esc(nm())+' y creará su certificado contigo.</p><button class="ncc-cta" data-ncc="next">Continuar</button><button class="ncc-ghost" data-ncc="back">Volver al formulario</button></div></div>'}
 if(s==='nip')h='<h1>Para el <em>médico veterinario</em></h1><p class="ncc-sub">Ingresa tu NIP de trabajador para crear el certificado de '+esc(nm())+'.</p>'
  +'<div class="ncc-nip">'+[0,1,2,3].map(function(i){return '<input id="nccNip'+i+'" inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Dígito '+(i+1)+' del NIP">'}).join('')+'</div>'
  +'<div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="nip-next">Continuar →</button>';
 if(s==='servicio')h='<h1>Tipo de <em>servicio realizado</em></h1><p class="ncc-sub">Selecciona el servicio que se realizó para '+esc(nm())+', para que su certificado lo diga exactamente.</p><div class="ncc-grid" style="grid-template-columns:1fr 1fr">'
  +['Individual','Comunitaria'].map(function(t){return '<button type="button" class="ncc-choice '+(D.cremation===t?'sel':'')+'" data-ncc="tipo" data-v="'+t+'" style="padding:26px 8px;font-size:17px">Cremación<br>'+t+'</button>'}).join('')+'</div><button class="ncc-cta" data-ncc="next">Continuar →</button>';
 if(s==='certificado')h='<h1>El certificado de <em>'+esc(nm())+'</em></h1><p class="ncc-sub">Así quedará, con sus datos. Puedes descargarlo o enviarlo por WhatsApp.</p><div id="nccCert"><p class="ncc-sub">Preparando el certificado…</p></div>'
  +'<button class="ncc-cta" data-ncc="dl-digital">Descargar certificado digital</button><button class="ncc-ghost" data-ncc="dl-imprimir">Para imprimir (fondo blanco)</button><button class="ncc-ghost" data-ncc="wa">Enviar por WhatsApp</button><button class="ncc-ghost" data-ncc="close">Terminar y volver</button>';
 root.innerHTML='<div class="ncc-in"><div class="ncc-top"><b>NEXTLI</b><span>Certificado de defunción</span><button class="ncc-x" data-ncc="close" aria-label="Cerrar">×</button></div><div class="ncc-card">'+head()+h+'</div></div>'+modal;
 root.scrollTop=0;
 var ph=document.getElementById('nccPhrase');if(ph)ph.oninput=function(){document.getElementById('nccCount').textContent=ph.value.length};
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
