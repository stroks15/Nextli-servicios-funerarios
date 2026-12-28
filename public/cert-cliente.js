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
var STEPS=['bienvenida','nombre','especie','raza','edad','fecha','propietario','tipo','frase','revision','certificado'];
var step=0,open=false,depth=0,suppressPop=false,certCanvas=null,root=null;
var CSS='.ncc{position:fixed;inset:0;z-index:12000;background:linear-gradient(180deg,#0b192c 0,#16283f 34%,#f7efdd 34.2%,#f7efdd 100%);overflow:auto;font-family:Georgia,serif;color:#2b2118}'
+'.ncc-in{max-width:560px;margin:0 auto;padding:18px 16px 48px}'
+'.ncc-top{display:flex;align-items:center;justify-content:space-between;color:#f3efe1;margin-bottom:8px}'
+'.ncc-top b{letter-spacing:.08em}.ncc-x{width:42px;height:42px;border-radius:50%;border:1.5px solid #c9a45c;background:transparent;color:#f3efe1;font-size:22px;cursor:pointer}'
+'.ncc-card{background:#fffdf7;border:1px solid #e3d3ae;border-radius:28px;padding:26px 20px;box-shadow:0 18px 45px rgba(80,55,10,.18);margin-top:26px}'
+'.ncc-bar{height:5px;background:#eadfc2;border-radius:99px;overflow:hidden;margin:14px 0}.ncc-bar i{display:block;height:100%;background:linear-gradient(90deg,#0b192c,#c9a45c);transition:width .3s}'
+'.ncc h1{font-size:33px;line-height:1.12;text-align:center;margin:12px 0 10px;font-weight:500}.ncc h1 em{color:#b98a3e}'
+'.ncc-sub{text-align:center;color:#6d5c48;font-size:16.5px;line-height:1.55;margin:0 auto 18px;max-width:440px}'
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
+'.ncc-err{color:#9b2c2c;text-align:center;min-height:22px;font-family:Arial,sans-serif;font-size:14px;margin-top:10px}'
+'.ncc-row{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px solid #eee0bd}.ncc-row b{text-align:right}'
+'.ncc canvas{width:100%;height:auto;display:block;box-shadow:0 10px 30px rgba(0,0,0,.22);border-radius:6px}'
+'.ncc-count{text-align:right;color:#8a6d35;font-family:Arial,sans-serif;font-size:12px;margin-top:5px}';
function ensureRoot(){if(root)return;var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 root=document.createElement('div');root.className='ncc';root.style.display='none';root.setAttribute('role','dialog');root.setAttribute('aria-label','Certificado de defunción cliente');document.body.appendChild(root)}
function choices(){var m={},out=[];ANIMALS.forEach(function(a){if(a.cat!==D.species)return;var k=a.animal+'|'+a.breed;if(!m[k]){m[k]=a;out.push(a)}});return out.sort(function(a,b){return lab(a.breed||a.animal).localeCompare(lab(b.breed||b.animal),'es')})}
function colors(){return ANIMALS.filter(function(a){return a.animal+'|'+a.breed===D.breedKey})}
function animalImg(){if(D.animalFile)return D.animalFile;var c=colors();if(c.length)return c[0].file;var g=ANIMALS.filter(function(a){return a.cat===D.species})[0];return g?g.file:''}
function nm(){return D.name||'tu compañero'}
function head(){return '<div class="ncc-head"><button class="ncc-back" data-ncc="back" aria-label="Atrás">‹</button><span class="ncc-step">Paso '+(step+1)+' de '+STEPS.length+'</span><span style="width:44px"></span></div><div class="ncc-bar"><i style="width:'+((step+1)/STEPS.length*100)+'%"></i></div>'}
function render(){
 var s=STEPS[step],h='';
 if(s==='bienvenida')h='<h1>Su certificado, <em>con todo tu amor</em></h1><p class="ncc-sub">Sabemos que duele perderlo. Respira: iremos paso a paso, sin prisa y sin preguntas de venta. Solo necesitamos algunos datos para honrar su vida en su certificado de defunción.</p><button class="ncc-cta" data-ncc="next">Comenzar con calma →</button>';
 if(s==='nombre')h='<h1>¿Cómo se llamaba <em>tu compañero</em>?</h1><p class="ncc-sub">Su nombre es lo más importante del certificado. Escríbelo tal como te gusta recordarlo.</p><label class="ncc-lbl">Su nombre</label><input class="ncc-inp" id="nccName" value="'+esc(D.name)+'" placeholder="Escribe su nombre"><div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="next">Continuar →</button>';
 if(s==='especie'){var sp=[['perro','Perro','perro__chihuahua__crema.png'],['gato','Gato','gato__siames__crema_cafe.png'],['ave','Ave','canario__amarillo.png'],['pez','Pez','pez__betta__azul.png'],['otro','Otro','conejo__blanco.png']];
  h='<h1>¿Qué especie era <em>'+esc(nm())+'</em>?</h1><p class="ncc-sub">Con esto buscaremos una imagen que se le parezca, para verlo en su certificado.</p><div class="ncc-grid">'+sp.map(function(x){return '<button class="ncc-choice '+(D.species===x[0]?'sel':'')+'" data-ncc="species" data-v="'+x[0]+'"><img src="'+IMG+x[2]+'" alt="">'+x[1]+'</button>'}).join('')+'</div><div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="next">Continuar →</button>'}
 if(s==='raza'){var ch=choices(),cols=colors(),img=animalImg();
  h='<h1>¿Qué <em>raza y color</em> era?</h1><p class="ncc-sub">Elige la raza de '+esc(nm())+' y su color principal. Si no aparece, escríbela: lo importante es que se parezca a él o ella.</p>'
  +'<label class="ncc-lbl">Raza</label><select class="ncc-inp" id="nccBreed"><option value="">Elige la raza</option>'+ch.map(function(a){var k=a.animal+'|'+a.breed;var t=(D.species==='perro'||D.species==='gato')?(a.breed?lab(a.breed):'Sin raza / doméstico'):lab(a.animal)+(a.breed?' · '+lab(a.breed):'');return '<option value="'+k+'" '+(D.breedKey===k?'selected':'')+'>'+t+'</option>'}).join('')+'<option value="__custom__" '+(D.breedKey==='__custom__'?'selected':'')+'>Otro / mestizo / no aparece</option></select>'
  +(D.breedKey==='__custom__'?'<label class="ncc-lbl">¿Qué raza o animal era?</label><input class="ncc-inp" id="nccCustom" value="'+esc(D.custom)+'" placeholder="Escríbelo aquí">':'')
  +'<div class="ncc-animal">'+(img?'<img src="'+IMG+img+'" alt="" onerror="this.style.display=\'none\'">':'')+'<div class="ncc-cap">'+(D.breed?esc(nm())+' · '+esc(D.breed)+(D.color?' · '+esc(colLab(D.color)):''):'Elige su raza para verlo aquí')+'</div></div>'
  +(cols.length?'<label class="ncc-lbl" style="text-align:center">Color</label><div class="ncc-colors">'+cols.map(function(a){return '<button class="ncc-color '+(D.animalFile===a.file?'sel':'')+'" data-ncc="color" data-f="'+a.file+'" data-c="'+a.color+'"><img src="'+IMG+a.file+'" alt=""><br>'+colLab(a.color)+'</button>'}).join('')+'</div>':'')
  +(D.breedKey?'<label class="ncc-lbl">¿Otro color? Escríbelo (opcional)</label><input class="ncc-inp" id="nccColorOther" value="'+esc(D.colorOther)+'" placeholder="Otro color">':'')
  +'<div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="next">Continuar →</button>'}
 if(s==='edad')h='<h1>¿Cuántos años <em>te acompañó</em>?</h1><p class="ncc-sub">Cada año a tu lado cuenta. Si no estás seguro, una edad aproximada está bien.</p><label class="ncc-lbl">Edad aproximada</label><input class="ncc-inp" id="nccAge" value="'+esc(D.age)+'" placeholder="Ejemplo: 16 años"><div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="next">Continuar →</button>';
 if(s==='fecha')h='<h1>¿Qué día <em>partió</em>?</h1><p class="ncc-sub">Sabemos que es una fecha que duele. La pondremos con respeto en su certificado.</p><label class="ncc-lbl">Fecha de fallecimiento</label><input class="ncc-inp" type="date" id="nccDate" value="'+esc(D.date)+'"><div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="next">Continuar →</button>';
 if(s==='propietario')h='<h1>¿Quién fue <em>su familia</em>?</h1><p class="ncc-sub">Tu nombre aparecerá como propietario o tutor, la persona que lo amó y lo cuidó.</p><label class="ncc-lbl">Nombre del propietario / tutor</label><input class="ncc-inp" id="nccOwner" value="'+esc(D.owner)+'" placeholder="Tu nombre completo"><div class="ncc-err" id="nccErr"></div><button class="ncc-cta" data-ncc="next">Continuar →</button>';
 if(s==='tipo')h='<h1>¿Qué tipo de <em>cremación</em> fue?</h1><p class="ncc-sub">Solo para que el certificado diga exactamente el servicio que recibió '+esc(nm())+'.</p><div class="ncc-grid" style="grid-template-columns:1fr 1fr">'
  +['Individual','Comunitaria'].map(function(t){return '<button class="ncc-choice '+(D.cremation===t?'sel':'')+'" data-ncc="tipo" data-v="'+t+'" style="padding:22px 8px">'+t+'</button>'}).join('')+'</div><button class="ncc-cta" data-ncc="next">Continuar →</button>';
 if(s==='frase')h='<h1>¿Qué quieres <em>decirle</em>?</h1><p class="ncc-sub">Escribe tu mensaje de despedida para '+esc(nm())+', con tus palabras. Puede ser largo: cabrá completo en su certificado. Si hoy no te salen las palabras, puedes dejarlo en blanco.</p><label class="ncc-lbl">Mensaje personalizado de despedida</label><textarea class="ncc-inp" id="nccPhrase" rows="6" maxlength="600" placeholder="Ejemplo: Siempre en mi corazón…">'+esc(D.phrase)+'</textarea><div class="ncc-count"><span id="nccCount">'+D.phrase.length+'</span>/600</div><button class="ncc-cta" data-ncc="next">Continuar →</button>';
 if(s==='revision'){var rows=[['Compañero',D.name],['Especie / raza',D.breed||D.custom],['Color',D.colorOther||colLab(D.color)],['Edad',D.age],['Fecha de fallecimiento',D.date],['Propietario / tutor',D.owner],['Tipo de cremación',D.cremation],['Mensaje',D.phrase||'—']];
  h='<h1>Revisa <em>con calma</em></h1><div class="ncc-animal"><img src="'+IMG+animalImg()+'" alt=""></div>'+rows.map(function(r){return '<div class="ncc-row"><span>'+r[0]+'</span><b>'+esc(r[1]||'—')+'</b></div>'}).join('')+'<button class="ncc-cta" data-ncc="next">Ver su certificado →</button>'}
 if(s==='certificado')h='<h1>El certificado de <em>'+esc(nm())+'</em></h1><p class="ncc-sub">Así quedará, con sus datos. Puedes descargarlo o enviarlo por WhatsApp.</p><div id="nccCert"><p class="ncc-sub">Preparando el certificado…</p></div>'
  +'<button class="ncc-cta" data-ncc="dl-digital">Descargar certificado digital</button><button class="ncc-ghost" data-ncc="dl-imprimir">Para imprimir (fondo blanco)</button><button class="ncc-ghost" data-ncc="wa">Enviar por WhatsApp</button><button class="ncc-ghost" data-ncc="close">Terminar y volver</button>';
 root.innerHTML='<div class="ncc-in"><div class="ncc-top"><b>NEXTLI</b><span>Certificado de defunción</span><button class="ncc-x" data-ncc="close" aria-label="Cerrar">×</button></div><div class="ncc-card">'+head()+h+'</div></div>';
 root.scrollTop=0;
 var ph=document.getElementById('nccPhrase');if(ph)ph.oninput=function(){document.getElementById('nccCount').textContent=ph.value.length};
 var br=document.getElementById('nccBreed');if(br)br.onchange=function(){setBreed(br.value)};
 if(s==='certificado')buildCert();
}
function err(t){var e=document.getElementById('nccErr');if(e)e.textContent=t}
function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
function collect(){var s=STEPS[step];
 if(s==='nombre'){D.name=val('nccName');if(!D.name){err('Escribe su nombre para continuar.');return false}}
 if(s==='especie'&&!D.species){err('Elige su especie.');return false}
 if(s==='raza'){if(D.breedKey==='__custom__')D.custom=val('nccCustom');D.colorOther=val('nccColorOther')||D.colorOther;
  if(!D.breedKey){err('Elige la raza para continuar.');return false}
  if(D.breedKey==='__custom__'&&!D.custom){err('Escribe qué raza o animal era.');return false}
  if(D.breedKey!=='__custom__'&&!D.color&&!D.colorOther){err('Elige su color tocando su imagen.');return false}}
 if(s==='edad'){D.age=val('nccAge');if(!D.age){err('Escribe su edad aproximada.');return false}}
 if(s==='fecha'){D.date=val('nccDate');if(!D.date){err('Elige la fecha en que partió.');return false}}
 if(s==='propietario'){D.owner=val('nccOwner');if(!D.owner){err('Escribe el nombre del propietario.');return false}}
 if(s==='frase')D.phrase=val('nccPhrase');
 return true}
function go(n){step=n;depth++;history.pushState({ncc:step},'');render()}
function setBreed(k){D.breedKey=k;D.color='';D.colorOther='';D.animalFile='';
 if(k==='__custom__'){D.breed='';D.custom=''}else{var a=ANIMALS.filter(function(x){return x.animal+'|'+x.breed===k})[0];D.breed=a?(a.breed?lab(a.breed):lab(a.animal)):'';D.custom=''}render()}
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
 else if(a==='next'){if(collect())go(Math.min(step+1,STEPS.length-1))}
 else if(a==='species'){var v=b.getAttribute('data-v');if(D.species!==v){D.species=v;D.breedKey='';D.breed='';D.custom='';D.color='';D.colorOther='';D.animalFile=''}render()}
 else if(a==='color'){D.animalFile=b.getAttribute('data-f');D.color=b.getAttribute('data-c');D.colorOther='';render()}
 else if(a==='tipo'){D.cremation=b.getAttribute('data-v');render()}
 else if(a==='dl-digital')download('digital');
 else if(a==='dl-imprimir')download('imprimir');
 else if(a==='wa')sendWA();
});
window.NextliCertCliente={
 open:function(prefill){ensureRoot();
  var p=prefill||(CFG.prefill?CFG.prefill():null);
  if(p){['name','species','breed','custom','color','colorOther','animalFile','age','date','owner','phrase'].forEach(function(k){if(p[k])D[k]=p[k]});if(p.cremation)D.cremation=p.cremation}
  open=true;step=0;depth=1;root.style.display='block';document.body.style.overflow='hidden';
  history.pushState({ncc:0},'');render()},
 close:close,
 _data:function(){return D}
};
})();
