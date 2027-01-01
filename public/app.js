/* ============================================================
   NEXTLI · Configurador (cliente + Modo Trabajador)
   Depende de: config.js, certificate.js, inventory.js
   ============================================================ */
const CFG = window.NEXTLI_CONFIG || {};
const INV = window.NextliInventory;
const CERT = window.NextliCertificate;
const IMAGE_BASE = CFG.IMAGE_BASE || 'https://nextli-personaliza-despedida.vercel.app/images/';
const WA_NUMBER = CFG.WA_NUMBER || '525521889698';

const SIZE_LABEL = { chico: 'Chico (0–10 kg)', mediano: 'Mediano (11–25 kg)', grande: 'Grande (26–45 kg)', xl: 'Extra grande (+45 kg)' };
const breedSize = {
  Chihuahueño:'chico', Chihuahua:'chico', Poodle:'chico', Pug:'chico', Schnauzer:'chico', 'Schnauzer miniatura':'chico', Yorkshire:'chico', 'Yorkshire Terrier':'chico', Maltés:'chico', Pomerania:'chico', 'Bulldog francés':'mediano', 'Bulldog inglés':'mediano', Beagle:'mediano', 'Basset Hound':'mediano', 'Border Collie':'mediano', Bóxer:'grande', Boxer:'grande', 'Chow Chow':'mediano', Cocker:'mediano', 'Cocker Spaniel':'mediano', Corgi:'chico', Dálmata:'mediano', Dóberman:'grande', 'Golden Retriever':'grande', Labrador:'grande', 'Gran danés':'xl', 'Husky siberiano':'grande', 'Pastor alemán':'grande', 'Pastor belga':'grande', Pitbull:'mediano', Rottweiler:'grande', Salchicha:'chico', Samoyedo:'grande', 'Shih Tzu':'chico', Weimaraner:'grande', Xoloitzcuintli:'mediano', Akita:'grande'
};
const catSize = { Siamés:'chico', Persa:'chico', 'Maine Coon':'mediano', Ragdoll:'mediano', Bengalí:'chico', Británico:'chico', Sphynx:'chico' };
const speciesWeight = { perro:'mediano', gato:'chico', ave:'chico', pez:'chico', otro:'chico' };
const otherAnimalWeight = { Conejo:'chico', Cuyo:'chico', Hámster:'chico', Hamster:'chico', Rata:'chico', Chinchilla:'chico', Tortuga:'chico', Ajolote:'chico', Iguana:'chico', Gecko:'chico', Camaleón:'chico', Serpiente:'chico', Pato:'chico', Gallina:'chico', Hurón:'chico', Huron:'chico', Erizo:'chico' };
const breedWeightRanges = {
  'Akita':'32–45 kg','Basset Hound':'20–29 kg','Beagle':'9–14 kg','Border Collie':'14–20 kg','Bóxer':'25–32 kg',
  'Bulldog francés':'8–14 kg','Bulldog inglés':'18–25 kg','Chihuahua':'1.5–3 kg','Chow Chow':'20–32 kg','Cocker Spaniel':'11–15 kg',
  'Corgi':'10–14 kg','Dálmata':'20–32 kg','Dóberman':'30–40 kg','Golden Retriever':'25–34 kg','Gran danés':'50–80 kg',
  'Husky siberiano':'16–27 kg','Labrador':'25–36 kg','Maltés':'3–4 kg','Pastor alemán':'22–40 kg','Pastor belga':'20–30 kg',
  'Pitbull':'14–27 kg','Pomerania':'1.5–3.5 kg','Poodle':'2–32 kg (según variedad)','Pug':'6–8 kg','Rottweiler':'35–60 kg',
  'Salchicha':'7–15 kg','Samoyedo':'16–30 kg','Schnauzer miniatura':'5–9 kg','Shih Tzu':'4–7.5 kg','Weimaraner':'25–40 kg',
  'Xoloitzcuintli':'4–25 kg (según talla)','Yorkshire Terrier':'2–3.5 kg',
  'Bengala':'4–7 kg','Británico':'4–8 kg','Maine Coon':'5–9 kg','Persa':'3–5.5 kg','Ragdoll':'4–9 kg','Siamés':'3–5 kg','Sphynx':'3–5 kg'
};
const speciesWeightRanges = { gato:'3–6 kg (orientativo)', ave:'según especie y tamaño', pez:'según especie y tamaño', otro:'según especie y tamaño', perro:'según raza y talla' };
const otherAnimalWeightRanges = { Conejo:'1–3 kg', Cuyo:'0.7–1.2 kg', Hamster:'0.1–0.2 kg', Hámster:'0.1–0.2 kg', Rata:'0.25–0.5 kg', Chinchilla:'0.4–0.8 kg', Tortuga:'según especie', Ajolote:'0.06–0.2 kg', Iguana:'según especie y edad', Gecko:'0.03–0.1 kg', Camaleón:'según especie', Serpiente:'según especie', Pato:'1–4 kg', Gallina:'1.5–3.5 kg', Hurón:'0.6–2 kg', Huron:'0.6–2 kg', Erizo:'0.3–0.6 kg' };
function recommendedWeightText() {
  return breedWeightRanges[state.breed] || otherAnimalWeightRanges[state.otherSpecies] || speciesWeightRanges[state.species] || 'según especie y tamaño';
}

/* ---------- Catálogo de mascotas: archivos PNG reales del repositorio ---------- */
const ANIMAL_IMAGE_FILES = `
perro__akita__atigrado perro__akita__blanco perro__akita__cafe perro__akita__cafe_blanco perro__akita__plata perro__akita__rojo perro__akita__sesamo perro__basset_hound__cafe_blanco perro__basset_hound__limon_blanco perro__basset_hound__rojo_blanco perro__basset_hound__tricolor perro__beagle__cafe_blanco perro__beagle__chocolate_blanco perro__beagle__limon_blanco perro__beagle__tricolor perro__border_collie__azul_merle perro__border_collie__cafe_blanco perro__border_collie__chocolate_blanco perro__border_collie__negro_blanco perro__border_collie__rojo_merle perro__border_collie__sable_blanco perro__border_collie__tricolor perro__boxer__atigrado perro__boxer__blanco perro__boxer__cafe perro__boxer__cafe_blanco perro__boxer__leonado perro__bulldog_frances__atigrado perro__bulldog_frances__atigrado_blanco perro__bulldog_frances__beige perro__bulldog_frances__beige_blanco perro__bulldog_frances__blanco_negro perro__bulldog_frances__crema perro__bulldog_frances__leonado perro__bulldog_frances__negro perro__bulldog_ingles__atigrado perro__bulldog_ingles__blanco perro__bulldog_ingles__blanco_rojo perro__bulldog_ingles__cafe perro__bulldog_ingles__cafe_blanco perro__bulldog_ingles__leonado perro__bulldog_ingles__rojo perro__chihuahua__atigrado perro__chihuahua__azul perro__chihuahua__blanco perro__chihuahua__cafe perro__chihuahua__cafe_blanco perro__chihuahua__chocolate perro__chihuahua__crema perro__chihuahua__lila perro__chihuahua__miel perro__chihuahua__miel_blanco perro__chihuahua__miel_solido perro__chihuahua__negro perro__chihuahua__negro_fuego perro__chihuahua__rojo perro__chow_chow__azul perro__chow_chow__blanco perro__chow_chow__cafe perro__chow_chow__canela perro__chow_chow__negro perro__chow_chow__rojo perro__cocker_spaniel__chocolate perro__cocker_spaniel__dorado perro__cocker_spaniel__negro perro__cocker_spaniel__negro_fuego perro__cocker_spaniel__ruano_azul perro__cocker_spaniel__ruano_naranja perro__corgi__cafe_blanco perro__corgi__leonado_blanco perro__corgi__rojo_blanco perro__corgi__sable_blanco perro__corgi__tricolor perro__dalmata__blanco_higado perro__dalmata__blanco_negro perro__doberman__azul_fuego perro__doberman__cafe_fuego perro__doberman__isabela_fuego perro__doberman__negro_fuego perro__doberman__rojo_fuego perro__golden_retriever__crema perro__golden_retriever__dorado perro__golden_retriever__dorado_claro perro__golden_retriever__dorado_oscuro perro__gran_danes__arlequin perro__gran_danes__atigrado perro__gran_danes__azul perro__gran_danes__cafe perro__gran_danes__gris perro__gran_danes__leonado perro__gran_danes__mantle perro__gran_danes__negro perro__husky_siberiano__aguti_blanco perro__husky_siberiano__blanco perro__husky_siberiano__cafe_blanco perro__husky_siberiano__gris_blanco perro__husky_siberiano__negro_blanco perro__husky_siberiano__rojo_blanco perro__labrador__amarillo perro__labrador__amarillo_claro perro__labrador__chocolate perro__labrador__dorado perro__labrador__negro perro__labrador__rojo_zorro perro__maltes__blanco perro__maltes__crema perro__maltes__marfil perro__pastor_aleman__bicolor perro__pastor_aleman__cafe perro__pastor_aleman__gris_lobo perro__pastor_aleman__negro perro__pastor_aleman__negro_cafe perro__pastor_aleman__negro_fuego perro__pastor_aleman__negro_solido perro__pastor_aleman__sable perro__pastor_belga__cafe_negro perro__pastor_belga__leonado_laekenois perro__pastor_belga__leonado_malinois perro__pastor_belga__leonado_tervueren perro__pastor_belga__negro perro__pastor_belga__negro_groenendael perro__pitbull__atigrado perro__pitbull__azul perro__pitbull__blanco perro__pitbull__blanco_negro perro__pitbull__cafe perro__pitbull__cafe_blanco perro__pitbull__gris perro__pitbull__leonado perro__pitbull__negro perro__pitbull__rojo perro__pomerania__beaver perro__pomerania__blanco perro__pomerania__chocolate perro__pomerania__crema perro__pomerania__naranja perro__pomerania__negro perro__pomerania__particolor perro__pomerania__sable_naranja perro__poodle__albaricoque perro__poodle__blanco perro__poodle__cafe perro__poodle__crema perro__poodle__gris perro__poodle__negro perro__poodle__plata perro__poodle__rojo perro__pug__albaricoque perro__pug__beige perro__pug__cafe perro__pug__negro perro__pug__plata perro__rottweiler__negro_fuego perro__salchicha__arlequin perro__salchicha__atigrado perro__salchicha__cafe perro__salchicha__chocolate_fuego perro__salchicha__crema perro__salchicha__jabali perro__salchicha__negro perro__salchicha__negro_fuego perro__salchicha__rojo perro__samoyedo__blanco perro__samoyedo__crema perro__schnauzer_miniatura__blanco perro__schnauzer_miniatura__gris perro__schnauzer_miniatura__negro perro__schnauzer_miniatura__negro_plata perro__schnauzer_miniatura__negro_solido perro__schnauzer_miniatura__sal_pimienta perro__shih_tzu__atigrado_blanco perro__shih_tzu__blanco_cafe perro__shih_tzu__dorado_blanco perro__shih_tzu__higado perro__shih_tzu__negro perro__shih_tzu__negro_blanco perro__shih_tzu__negro_solido perro__shih_tzu__plata_blanco perro__weimaraner__gris perro__weimaraner__gris_azulado perro__weimaraner__gris_plata perro__xoloitzcuintli__bronce perro__xoloitzcuintli__cafe perro__xoloitzcuintli__gris perro__xoloitzcuintli__negro perro__xoloitzcuintli__pizarra perro__xoloitzcuintli__rojizo perro__yorkshire_terrier__azul_acero_dorado perro__yorkshire_terrier__azul_dorado perro__yorkshire_terrier__gris_dorado perro__yorkshire_terrier__negro_dorado perro__yorkshire_terrier__negro_tostado
gato__bengala__cafe gato__bengala__dorado gato__blanco gato__blanco_negro gato__britanico__blanco gato__britanico__gris gato__cafe gato__calico_tricolor gato__gris_atigrado gato__maine_coon__cafe gato__maine_coon__gris gato__naranja_atigrado gato__negro gato__persa__blanco gato__persa__gris gato__persa__naranja gato__persa__negro gato__ragdoll__blanco gato__ragdoll__blanco_cafe gato__siames__blanco gato__siames__crema_cafe gato__siames__gris gato__sphynx__blanco gato__sphynx__gris gato__sphynx__rosa
conejo__blanco conejo__blanco_negro conejo__cafe conejo__cafe_blanco conejo__gris conejo__gris_blanco conejo__lop_cafe conejo__naranja conejo__negro
cuyo__blanco cuyo__cafe cuyo__cafe_blanco cuyo__negro cuyo__tricolor
chinchilla__blanco chinchilla__gris hamster__blanco hamster__cafe hamster__dorado rata__blanca rata__gris
agapornis__azul agapornis__verde cacatua__blanco canario__amarillo canario__blanco canario__naranja guacamaya__rojo loro__verde ninfa__amarillo ninfa__gris periquito__amarillo periquito__australiano__amarillo periquito__australiano__azul periquito__australiano__verde
pez__betta__azul pez__betta__blanco pez__betta__rojo pez__dorado__blanco pez__dorado__naranja pez__guppy__naranja
ajolote__blanco ajolote__negro ajolote__rosa camaleon__verde erizo__blanco erizo__cafe_blanco gallina__blanca gecko__leopardo__amarillo huron__blanco huron__cafe_blanco huron__negro iguana__verde pato__blanco serpiente__maiz__naranja tortuga__cafe tortuga__orejas_rojas tortuga__verde
`.trim().split(/\s+/).map(file => file + '.png');

const ANIMAL_LABELS = {
  akita:'Akita', basset_hound:'Basset Hound', beagle:'Beagle', border_collie:'Border Collie', boxer:'Bóxer',
  bulldog_frances:'Bulldog francés', bulldog_ingles:'Bulldog inglés', chihuahua:'Chihuahua', chow_chow:'Chow Chow',
  cocker_spaniel:'Cocker Spaniel', corgi:'Corgi', dalmata:'Dálmata', doberman:'Dóberman', golden_retriever:'Golden Retriever',
  gran_danes:'Gran danés', husky_siberiano:'Husky siberiano', labrador:'Labrador', maltes:'Maltés', pastor_aleman:'Pastor alemán',
  pastor_belga:'Pastor belga', pitbull:'Pitbull', pomerania:'Pomerania', poodle:'Poodle', pug:'Pug', rottweiler:'Rottweiler',
  salchicha:'Salchicha', samoyedo:'Samoyedo', schnauzer_miniatura:'Schnauzer miniatura', shih_tzu:'Shih Tzu',
  weimaraner:'Weimaraner', xoloitzcuintli:'Xoloitzcuintli', yorkshire_terrier:'Yorkshire Terrier',
  bengala:'Bengala', britanico:'Británico', maine_coon:'Maine Coon', persa:'Persa', ragdoll:'Ragdoll', siames:'Siamés', sphynx:'Sphynx',
  australiano:'Australiano', orejas_rojas:'Orejas rojas', leopardo:'Leopardo', maiz:'Maíz', betta:'Betta', dorado:'Dorado', lop:'Lop', guppy:'Guppy'
};
const ANIMAL_KIND = {
  perro:'perro', gato:'gato',
  periquito:'ave', perico:'ave', agapornis:'ave', cacatua:'ave', canario:'ave', guacamaya:'ave', loro:'ave', ninfa:'ave',
  pez:'pez', guppy:'pez'
};
const OTHER_ANIMALS = new Set(['conejo','cuyo','hamster','rata','chinchilla','tortuga','ajolote','iguana','gecko','camaleon','serpiente','pato','gallina','huron','erizo']);

function parseAnimalImage(file) {
  const stem = file.replace(/\.png$/i, '');
  const p = stem.split('__');
  const animal = p[0];
  let breed = '', color = '';
  if (p.length >= 3) { breed = p[1]; color = p.slice(2).join('_'); }
  else {
    const tail = p[1] || '';
    if (animal === 'pez' && tail.startsWith('betta_')) { breed = 'betta'; color = tail.slice(6); }
    else color = tail;
  }
  const category = ANIMAL_KIND[animal] || (animal === 'perro' || animal === 'gato' ? animal : OTHER_ANIMALS.has(animal) ? 'otro' : 'otro');
  return { file, animal, breed, color, category, image: '/images/mascotas/' + file };
}
const ANIMAL_IMAGES = ANIMAL_IMAGE_FILES.map(parseAnimalImage);
const animalLabel = key => ANIMAL_LABELS[key] || key.replace(/_/g,' ').replace(/\b\w/g, c => c.toUpperCase());
function animalChoiceKey(item) { return item.animal + '|' + item.breed; }
function animalChoicesForCategory(category) {
  const seen = new Map();
  ANIMAL_IMAGES.filter(x => x.category === category).forEach(x => {
    const key = animalChoiceKey(x);
    if (!seen.has(key)) seen.set(key, x);
  });
  return [...seen.values()].sort((a,b) => animalLabel(a.breed || a.animal).localeCompare(animalLabel(b.breed || b.animal),'es'));
}
function selectedAnimalImages() {
  return ANIMAL_IMAGES.filter(x => state.animalKey && animalChoiceKey(x) === state.animalKey);
}
function animalColorLabel(slug) {
  const labels = { cafe:'Café', cafe_blanco:'Café y blanco', cafe_fuego:'Café fuego', negro_fuego:'Negro y fuego',
    negro_blanco:'Negro y blanco', blanco_negro:'Blanco y negro', blanco_cafe:'Blanco y café', gris_blanco:'Gris y blanco',
    crema_cafe:'Crema y café', naranja_atigrado:'Naranja atigrado', gris_atigrado:'Gris atigrado', calico_tricolor:'Calicó tricolor',
    tricolor:'Tricolor', amarillo:'Amarillo', azul:'Azul', verde:'Verde', rojo:'Rojo', naranja:'Naranja', dorado:'Dorado',
    blanco:'Blanco', negro:'Negro', gris:'Gris', rosa:'Rosa', beige:'Beige', beige_blanco:'Beige y blanco', atigrado:'Atigrado', chocolate:'Chocolate', crema:'Crema', miel_blanco:'Miel y blanco', negro_dorado:'Negro y dorado',
    miel:'Miel', amarillo:'Amarillo', aguti_blanco:'Agutí y blanco', albaricoque:'Albaricoque', amarillo_claro:'Amarillo claro', arlequin:'Arlequín', atigrado_blanco:'Atigrado y blanco', azul_acero_dorado:'Azul acero y dorado', azul_dorado:'Azul y dorado', azul_fuego:'Azul fuego', azul_merle:'Azul merle', beaver:'Beaver', bicolor:'Bicolor', blanca:'Blanca', blanco_higado:'Blanco e hígado', blanco_rojo:'Blanco y rojo', bronce:'Bronce', cafe_negro:'Café y negro', canela:'Canela', chocolate_blanco:'Chocolate y blanco', chocolate_fuego:'Chocolate y fuego', dorado_blanco:'Dorado y blanco', dorado_claro:'Dorado claro', dorado_oscuro:'Dorado oscuro', gris_azulado:'Gris azulado', gris_dorado:'Gris y dorado', gris_lobo:'Gris lobo', gris_plata:'Gris plata', higado:'Hígado', isabela_fuego:'Isabela fuego', jabali:'Jabalí', leonado:'Leonado', leonado_blanco:'Leonado y blanco', leonado_laekenois:'Leonado (Laekenois)', leonado_malinois:'Leonado (Malinois)', leonado_tervueren:'Leonado (Tervueren)', lila:'Lila', limon_blanco:'Limón y blanco', lop_cafe:'Lop café', mantle:'Mantle', marfil:'Marfil', miel_solido:'Miel sólido', negro_cafe:'Negro y café', negro_groenendael:'Negro (Groenendael)', negro_plata:'Negro y plata', negro_solido:'Negro sólido', negro_tostado:'Negro y tostado', orejas_rojas:'Orejas rojas', particolor:'Particolor', pizarra:'Pizarra', plata:'Plata', plata_blanco:'Plata y blanco', rojizo:'Rojizo', rojo_blanco:'Rojo y blanco', rojo_fuego:'Rojo fuego', rojo_merle:'Rojo merle', rojo_zorro:'Rojo zorro', ruano_azul:'Ruano azul', ruano_naranja:'Ruano naranja', sable:'Sable', sable_blanco:'Sable y blanco', sable_naranja:'Sable y naranja', sal_pimienta:'Sal y pimienta', sesamo:'Sésamo' };
  return labels[slug] || slug.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
}
function renderAnimalChoices() {
  const category = state.species;
  const select = $('breed');
  const field = $('breedField');
  if (!select || !field) return;
  const choices = animalChoicesForCategory(category);
  select.innerHTML = '<option value="">Selecciona…</option>' + choices.map(x => {
    const key = animalChoiceKey(x);
    const label = x.animal === 'perro' || x.animal === 'gato'
      ? (x.breed ? animalLabel(x.breed) : 'Gato doméstico / sin raza')
      : (x.breed ? animalLabel(x.animal) + ' · ' + animalLabel(x.breed) : animalLabel(x.animal));
    return '<option value="' + esc(key) + '">' + esc(label) + '</option>';
  }).join('') + '<option value="__custom__">No aparece en la lista</option>';
  $('animalThumbPreview').innerHTML = '';
  $('petColorChoices').innerHTML = '';
  $('petColor').innerHTML = '<option value="">Primero selecciona tu compañero…</option>';
  $('petColor').value = '';
  state.breed = ''; state.animalKey = ''; state.animalImage = ''; state.petColor = '';
  revealStepField('customAnimalField', false);
  revealStepField('animalThumbPreview', false);
}
function updateAnimalSelection(value) {
  const item = ANIMAL_IMAGES.find(x => animalChoiceKey(x) === value);
  state.animalKey = item ? value : '';
  state.animalImage = '';
  state.petColor = '';
  state.petColorOther = '';
  if (item) {
    const display = item.breed ? animalLabel(item.breed) : animalLabel(item.animal);
    state.breed = item.breed ? animalLabel(item.breed) : '';
    state.otherSpecies = animalLabel(item.animal);
    const thumb = $('animalThumbPreview');
    thumb.innerHTML = '<img src="' + item.image + '" alt="' + esc(display) + '" loading="lazy"><span>' + esc(display) + '</span>';
    revealStepField('animalThumbPreview', true);
    revealStepField('customAnimalField', false);
    const colors = selectedAnimalImages();
    $('petColor').innerHTML = '<option value="">Selecciona el color…</option>' + colors.map(x =>
      '<option value="' + esc(x.color) + '">' + esc(animalColorLabel(x.color)) + '</option>').join('');
    $('petColorChoices').innerHTML = colors.map(x =>
      '<button type="button" class="animal-color-option" data-animal-image="' + esc(x.image) + '" data-animal-color="' + esc(x.color) + '">' +
      '<img src="' + x.image + '" alt="" loading="lazy" decoding="async"><span>' + esc(animalColorLabel(x.color)) + '</span></button>').join('');
  } else if (value === '__custom__') {
    state.breed = 'No especificada';
    state.otherSpecies = '';
    $('animalThumbPreview').innerHTML = '<span class="animal-custom-note">Escribe el nombre de tu compañero.</span>';
    revealStepField('animalThumbPreview', true);
    revealStepField('customAnimalField', true);
    $('customAnimalName').value = '';
    $('petColor').innerHTML = '<option value="">Escribe el color…</option><option value="Otro">Otro</option>';
    $('petColorChoices').innerHTML = '';
  }
  if (!item && value !== '__custom__') { state.breed = ''; state.otherSpecies = ''; $('animalThumbPreview').innerHTML = ''; revealStepField('animalThumbPreview', false); }
  $('petColorOther').style.display = 'none';
  state.weight = ''; state.weightConfirmed = false; state.urnId = null;
  $('weightRange').value = '';
  autoWeight();
}
function selectAnimalColor(image, color) {
  state.animalImage = image;
  state.petColor = color;
  state.petColorOther = '';
  $('petColor').value = color;
  $('petColorOther').value = '';
  $('petColorOther').style.display = 'none';
  $('petColorChoices').querySelectorAll('.animal-color-option').forEach(b => b.classList.toggle('selected', b.dataset.animalImage === image));
  updatePetFlow();
  refreshRemisionPreview();
}


const URN_SLUG={clasica:'clasica-pewter',luna:'luna-pewter',talavera:'talavera',talpewter:'talavera-pewter',huesohuella:'huesito-huella',corazon:'corazon',casitalisa:'casita-lisa',casitateja:'casita-teja',huesocromado:'huesito-cromado'};
const URN_MATERIAL={clasica:'Pewter',luna:'Pewter',talavera:'Talavera',talpewter:'Talavera y pewter',huesocromado:'Acabado cromado'};
let guided=null,guidedStep=1,guidedSnap=null;
let workerMode = false, logoTaps = 0, workerUnlockArmed = false, workerUnlockTimer = null;
const WORKER_UNLOCK_WINDOW = 3000;
let state = { extraQuantities: {}, service: null, species: '', otherSpecies: '', breed: '', animalKey: '', animalImage: '', weight: '', weightConfirmed: false, urnId: null, plus: false, huella: false, cert: false, plusQty: 0, huellaQty: 0, certQty: 0, petColor: '', petColorOther: '', color: 'Plateado', frame: 'Plateado', frameIcons: [], frameIconColor: 'Negro', vinylExtraColor: 'Plateado', additionalNote: '', discountAmount: 0, discountReason: '', paymentStatus: 'No pagado', paymentOther: '' };

const $ = id => document.getElementById(id);
const val = id => (($(id)?.value || '').trim() || '—');
const esc = INV.esc;
const money = n => '$' + Number(n || 0).toLocaleString('es-MX');
const isCom = () => state.service === 'comunitaria';
const isEut = () => state.service === 'eutanasia';

/* ---------- Datos del inventario (precios vigentes) ---------- */
const getUrns = () => INV.urns();
const getUrn = id => getUrns().find(u => u.id === id);
const getExtra = id => INV.extras().find(x => x.id === id);
const comPrice = () => INV.com();

function localizeImg(img) {
  img.onerror = () => {
    if (img.src.startsWith('data:')) { img.style.opacity = '.18'; return; }
    if (!img.dataset.fallback) { img.dataset.fallback = '1'; img.src = IMAGE_BASE + img.src.split('/').pop(); }
    else img.style.opacity = '.18';
  };
}

/* ---------- Pasos ---------- */
function buildTrack() {
  $('stepsTrack').innerHTML = ['🐾', '🐶', '🐱', '🐦', '🐰'].map((x, i) => `<div class="step-dot ${i === 0 ? 'active' : ''}" id="dot${i + 1}"><span class="step-icon">${x}</span></div>${i < 4 ? '<div class="step-line"></div>' : ''}`).join('');
}
buildTrack();

/* ---------- Botón atrás del teléfono: vuelve al paso anterior ---------- */
// Cada avance del configurador guarda su paso en el historial del
// navegador. Así, el botón atrás del teléfono (y el del navegador)
// vuelve al paso anterior en vez de salir de la página.
let currentStep = 1;
let navDepth = 0; // pasos propios apilados sobre la entrada inicial
function pushStep(step) {
  try { history.pushState({ nextliStep: step }, ''); navDepth++; } catch (e) { /* sin historial */ }
}
function showWelcome() {
  navDepth = 0;
  document.body.classList.remove('app-ready');
  const w = $('welcomeScreen');
  if (w) { w.removeAttribute('aria-hidden'); w.hidden = false; }
}

function goTo(step, opts) {
  document.querySelectorAll('.step-panel').forEach(p => p.classList.toggle('active', String(p.dataset.step) === String(step)));
  for (let i = 1; i <= 5; i++) { $('dot' + i)?.classList.toggle('active', i === step); $('dot' + i)?.classList.toggle('done', typeof step === 'number' && i < step); }
  $('stepProgressLabel').textContent = step === 'apertura' ? 'Comencemos' : step === 'raza' ? 'Raza y color' : `Paso ${step} de 5`;
  currentStep = step;
  if (!opts || opts.push !== false) pushStep(step);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (step === 2) urnCarousel.refresh();
  if (step === 3) { extrasCarousel.refresh(); renderExtrasMain(); updatePersonalizationPreviews(); }
}

window.addEventListener('popstate', function(event) {
  const s = event.state && event.state.nextliStep;
  if (s === 'welcome') { showWelcome(); return; }
  if ((typeof s === 'number' && s >= 1 && s <= 5) || s === 'apertura' || s === 'raza') {
    navDepth = Math.max(0, navDepth - 1);
    goTo(s, { push: false });
  }
});

/* ---------- Carrusel (scroll-snap + flechas + puntos) ---------- */
function initCarousel(rootId, trackId, dotsId) {
  const root = $(rootId), track = $(trackId), dotsEl = $(dotsId);
  const prev = root.querySelector('.prev'), next = root.querySelector('.next');
  const cards = () => [...track.querySelectorAll('.pcard')];
  const stepPx = () => { const c = cards()[0]; return c ? c.getBoundingClientRect().width + 14 : track.clientWidth * 0.8; };
  let raf = 0;
  function activeIndex() {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bd = Infinity;
    cards().forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function update() {
    const max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft >= max - 4 || max <= 4;
    const ai = activeIndex();
    dotsEl.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === ai));
  }
  function buildDots() {
    dotsEl.innerHTML = cards().map((_, i) => `<button type="button" aria-label="Ir a la tarjeta ${i + 1}"></button>`).join('');
    dotsEl.querySelectorAll('button').forEach((b, i) => b.onclick = () => centerOn(cards()[i]));
  }
  function centerOn(card, smooth = true) {
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
  }
  prev.onclick = () => track.scrollBy({ left: -stepPx(), behavior: 'smooth' });
  next.onclick = () => track.scrollBy({ left: stepPx(), behavior: 'smooth' });
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  window.addEventListener('resize', () => requestAnimationFrame(update));
  return { refresh() { buildDots(); update(); }, centerOn, update };
}
const urnCarousel = initCarousel('urnCarousel', 'urnGrid', 'urnDots');
const extrasCarousel = initCarousel('extrasCarousel', 'extrasTrack', 'extrasDots');

function cardKey(e, fn) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }

/* ---------- Urnas ---------- */
let urnsDirty = true;
function hasValidUrn() { const u = getUrn(state.urnId); return !!(u && !u.soldOut && state.weight && u.prices[state.weight]); }
function hasValidSelection() { return !!state.weightConfirmed && hasPetColor() && (isCom() ? !!(state.weight && comPrice()[state.weight]) : hasValidUrn()); }
function syncUrnControls() { $('next2').disabled = !hasValidSelection(); updateTotal();
  const bar=$('urnSticky'); if(bar){ const u=getUrn(state.urnId); const show=!isCom()&&!isEut()&&state.weightConfirmed;
    bar.hidden=!show;
    if(show) $('urnStickyInfo').innerHTML=u?esc(val('petName')==='—'?'Tu compañero':val('petName'))+' · '+esc(u.name)+'<br><b>'+money(u.prices[state.weight])+' MXN</b>':'Toca una urna para elegirla';
    $('urnStickyNext').disabled=!hasValidSelection();
  }
}

function buildUrnCards() {
  const grid = $('urnGrid');
  const left = grid.scrollLeft;
  grid.innerHTML = '';
  getUrns().forEach(u => {
    const c = document.createElement('div');
    c.className = 'pcard'; c.dataset.id = u.id; c.setAttribute('role', 'button'); c.tabIndex = 0;
    c.innerHTML = `${u.id==='clasica'?'<span class="nx-best">Más elegida</span>':''}<button type="button" class="nx-zoom" aria-label="Ver ${esc(u.name)} de cerca">⌕</button><div class="pcard-media"><span class="pcard-badge" hidden></span><img src="${esc(u.img)}" alt="${esc(u.name)}" loading="lazy" decoding="async"></div>
      <div class="pcard-body"><h5>${esc(u.name)}</h5><p class="pcard-desc">${esc(u.desc)}</p><div class="pcard-price"></div></div>`;
    localizeImg(c.querySelector('img'));
    c.querySelector('.nx-zoom').addEventListener('click',e=>{e.stopPropagation();openUrnModal(u.id)});
    const pick = () => selectUrn(u.id);
    c.onclick = pick; c.onkeydown = e => cardKey(e, pick);
    grid.appendChild(c);
  });
  grid.scrollLeft = left;
  urnsDirty = false;
}

function refreshUrnCards() {
  const size = state.weight || null;
  getUrns().forEach(u => {
    const c = $('urnGrid').querySelector(`[data-id="${u.id}"]`); if (!c) return;
    const inSize = !size || !!u.prices[size];
    c.classList.toggle('selected', state.urnId === u.id && !u.soldOut);
    c.classList.toggle('soldout', u.soldOut);
    c.classList.toggle('unavailable', !u.soldOut && !inSize);
    c.setAttribute('aria-pressed', state.urnId === u.id ? 'true' : 'false');
    const badge = c.querySelector('.pcard-badge');
    badge.hidden = !(u.soldOut || !inSize);
    badge.textContent = u.soldOut ? 'Agotada por ahora' : 'No disponible en este tamaño';
    const sizes = Object.values(u.prices);
    c.querySelector('.pcard-price').innerHTML = size
      ? (inSize ? money(u.prices[size]) + ' <small>MXN</small>' : '<small>Prueba con otro modelo</small>')
      : 'Desde ' + money(Math.min(...sizes)) + ' <small>MXN</small>';
  });
}

function renderUrns() {
  if (urnsDirty) buildUrnCards();
  refreshUrnCards();
  urnCarousel.refresh();
  $('urnHint').textContent = state.weight
    ? 'Estos son los precios para el tamaño que elegiste. Desliza para verlas todas.'
    : 'Desliza para conocerlas todas. Primero selecciona su peso para ver los precios.';
  syncUrnControls();
}

function selectUrn(id) {
  const u = getUrn(id); if (!u) return;
  if (u.soldOut) { INV.toast('Esta urna está agotada por ahora. Escríbenos y te sugerimos una parecida.'); return; }
  if (state.weight && !u.prices[state.weight]) { INV.toast('Esta urna no está disponible en ese tamaño. Te invitamos a ver otras opciones.'); return; }
  state.urnId = id;
  refreshUrnCards();
  urnCarousel.centerOn($('urnGrid').querySelector(`[data-id="${id}"]`));
  syncUrnControls();
}

/* ---------- Servicio comunitario: sin urna ---------- */
function syncEutanasiaWa(){
  const w=$('eutanasiaWaWrap'); if(!w)return;
  w.hidden=!isEut();
  const a=$('eutanasiaWa'); const ready=isEut()&&state.species&&state.weightConfirmed&&hasPetColor();
  const lines=['Hola NEXTLI, necesito información sobre el servicio de eutanasia asistida.','Especie: '+speciesLabel()];
  if(state.breed&&state.breed!=='No especificada')lines.push('Raza: '+state.breed);
  if(state.petColor)lines.push('Color: '+petColorLabel());
  if(state.weight)lines.push('Peso: '+(SIZE_LABEL[state.weight]||state.weight));
  a.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(lines.join('\n'));
  a.style.opacity=ready?'1':'.45'; a.style.pointerEvents=ready?'auto':'none'; a.setAttribute('aria-disabled',ready?'false':'true');
  a.textContent=ready?'💬 Enviar por WhatsApp':'💬 Completa especie, raza y peso';
}
function applyServiceUI() {
  const com = isCom();
  $('urnPickerWrap').style.display = (com || isEut() || !state.weightConfirmed) ? 'none' : '';
  syncEutanasiaWa();
  const note = $('comNote');
  if (com) {
    const p = state.weight && comPrice()[state.weight];
    note.style.display = state.weightConfirmed ? 'block' : 'none';
    note.textContent = !state.weight ? 'En la cremación comunitaria no se recupera la urna. Elige su peso para ver el valor.'
      : p ? `Valor del servicio comunitario: ${money(p)} MXN.` : 'Para mascotas de más de 45 kg, escríbenos y te ayudamos con gusto a coordinar el servicio.';
  } else note.style.display = 'none';
  syncUrnControls();
}

function revealStepField(id, visible) { const el = $(id); if (!el) return; el.style.display = visible ? '' : 'none'; if (visible) el.classList.add('step-reveal'); else el.classList.remove('step-reveal'); }
function hasPetColor() {
  return !!state.petColor && (state.petColor !== 'Otro' || !!state.petColorOther.trim()) && (state.petColor !== 'Otro' ? !!state.animalImage : true);
}
function updatePetFlow() {
  const ready = state.animalKey ? true : state.breed === 'No especificada' ? !!(state.otherSpecies || '').trim() : state.species === 'otro' ? !!(state.otherSpecies || '').trim() : !!state.breed;
  const colorReady = ready && !!state.species;
  revealStepField('breedField', !!state.species);
  revealStepField('catBreedField', false);
  revealStepField('otherSpeciesField', false);
  revealStepField('petColorField', colorReady);
  revealStepField('weightField', colorReady && hasPetColor());
  revealStepField('manualWeightAction', colorReady && hasPetColor());
  const weightHint = $('manualWeightAction')?.querySelector('small');
  if (weightHint) weightHint.textContent = 'Peso adulto orientativo para ' + (state.breed || state.otherSpecies || speciesLabel()) + ': ' + recommendedWeightText() + '. Sugerencia de tamaño para la urna: ' + (SIZE_LABEL[state.weight] || SIZE_LABEL.chico) + '. Confirma el peso real si lo conoces.';
  revealStepField('confirmWeightBtn', colorReady && hasPetColor() && !!state.weight && !state.weightConfirmed);
  revealStepField('urnPickerWrap', !isCom() && !isEut() && colorReady && hasPetColor() && !!state.weightConfirmed);
  syncEutanasiaWa();
  syncUrnControls();
}
function recommendedWeightSize() {
  return breedSize[state.breed] || catSize[state.breed] || otherAnimalWeight[state.otherSpecies] || speciesWeight[state.species] || 'chico';
}
function autoWeight() {
  const s = recommendedWeightSize();
  if (s) { state.weight = s; $('weightRange').value = s; }
  else { state.weight = ''; $('weightRange').value = ''; }
  state.weightConfirmed = false;
  const u = getUrn(state.urnId); if (!u || !state.weight || !u.prices[state.weight] || u.soldOut) state.urnId = null;
  updatePetFlow(); renderUrns(); applyServiceUI();
}


/* ---------- Modal urna: zoom + ángulos ---------- */
let modalUrnId='',modalAngle=2,zoomScale=1,zoomX=0,zoomY=0,pinchD=0,dragStart=null;
function angleSrc(u,n){return '/images/urnas/'+(URN_SLUG[u.id]||u.id)+'-'+n+'.png'}
function openUrnModal(id){modalUrnId=id;modalAngle=2;zoomScale=1;zoomX=0;zoomY=0;renderUrnModal()}
function applyZoom(){const img=$('nxZoomImg');if(img){img.style.transform=`translate(${zoomX}px,${zoomY}px) scale(${zoomScale})`;img.style.cursor=zoomScale>1?'grab':'zoom-in'}}
function renderUrnModal(){
  const u=getUrn(modalUrnId); if(!u)return;
  let dlg=$('nxUrnModal'); if(!dlg){dlg=document.createElement('dialog');dlg.id='nxUrnModal';dlg.className='nx-urn-modal';document.body.appendChild(dlg);dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});}
  const p=state.weight?u.prices[state.weight]:null;
  dlg.innerHTML=`<button type="button" class="btn btn-outline" style="float:right" id="nxModalClose" aria-label="Cerrar">×</button>
  ${u.id==='clasica'?'<span class="nx-added">Más elegida</span>':''}<h3 style="font:600 26px 'Playfair Display',serif;margin:8px 0 2px">${esc(u.name)}</h3><p style="color:#6d5c48;margin:0">${esc(u.desc)}</p>
  <div class="nx-zoomstage" id="nxZoomStage"><img id="nxZoomImg" src="${angleSrc(u,modalAngle)}" alt="${esc(u.name)}"><span class="nx-zoomhint">⌕ Pellizca o toca para acercar</span></div>
  <div class="nx-angles">${[1,2,3].map(n=>`<button type="button" class="${modalAngle===n?'sel':''}" data-angle="${n}" aria-label="Ángulo ${n}"><img src="${angleSrc(u,n)}" alt=""></button>`).join('')}</div>
  <div class="nx-pricegold">${p?money(p)+' MXN':'No disponible en este tamaño'}</div>
  <div class="nx-ficha"><div><b>Material</b>${esc(URN_MATERIAL[u.id]||'Por confirmar')}</div><div><b>Tamaño / Peso</b>${esc(SIZE_LABEL[state.weight]||'Por confirmar')}</div><div><b>Medidas en cm</b>Por confirmar</div></div>
  <button type="button" class="btn btn-dark" style="width:100%" id="nxModalSelect" ${p?'':'disabled'}>Seleccionar esta urna</button>`;
  dlg.querySelectorAll('img').forEach(img=>{img.onerror=()=>{img.onerror=null;img.src=u.img}});
  $('nxModalClose').onclick=()=>dlg.close();
  dlg.querySelectorAll('[data-angle]').forEach(b=>b.onclick=()=>{modalAngle=+b.dataset.angle;zoomScale=1;zoomX=0;zoomY=0;renderUrnModal()});
  $('nxModalSelect').onclick=()=>{selectUrn(u.id);dlg.close()};
  if(!dlg.open)dlg.showModal();
  applyZoom();
  const st=$('nxZoomStage'),img=$('nxZoomImg');
  st.addEventListener('touchstart',e=>{if(e.touches.length===2)pinchD=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)},{passive:true});
  st.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinchD){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);zoomScale=Math.min(3,Math.max(1,zoomScale*d/pinchD));pinchD=d;applyZoom()}},{passive:true});
  img.addEventListener('click',()=>{zoomScale=zoomScale>1?1:2;if(zoomScale===1){zoomX=0;zoomY=0}applyZoom()});
  img.addEventListener('pointerdown',e=>{if(zoomScale>1)dragStart={x:e.clientX-zoomX,y:e.clientY-zoomY}});
  img.addEventListener('pointermove',e=>{if(dragStart){zoomX=e.clientX-dragStart.x;zoomY=e.clientY-dragStart.y;applyZoom()}});
  img.addEventListener('pointerup',()=>dragStart=null);
}
/* ---------- Complementos ---------- */
let extrasDirty = true;
function buildExtraCards() {
  const track = $('extrasTrack'); const left = track.scrollLeft; track.innerHTML = '';
  INV.extras().forEach(x => {
    const c = document.createElement('div');
    c.className = 'pcard'; c.dataset.id = x.id; c.setAttribute('role', 'group'); c.setAttribute('aria-label', x.name + ': selecciona el complemento o ajusta su cantidad'); c.tabIndex = 0;
    c.innerHTML = `<div class="pcard-media"><span class="pcard-badge" hidden>Agotado por ahora</span><img src="${esc(x.img)}" alt="${esc(x.name)}" loading="lazy" decoding="async"></div>
      <div class="pcard-body"><p class="pcard-eyebrow">${esc(x.eyebrow)}</p><h5>${esc(x.name)}</h5><p class="pcard-desc">${esc(x.desc)}</p>
      <div class="pcard-price">+${money(x.price)} <small>MXN / unidad</small></div><button type="button" class="pcard-cta" tabindex="-1"></button><div class="extra-qty"><button type="button" data-qty-change="-1" aria-label="Quitar una unidad">−</button><output data-qty-value>0</output><button type="button" data-qty-change="1" aria-label="Agregar una unidad">+</button></div></div>`;
    localizeImg(c.querySelector('img'));
    if (x.id === 'vinilo-personalizado') {
      const config = document.createElement('div');
      config.className = 'personalization-config';
      config.dataset.vinylExtraConfig = '';
      config.hidden = true;
      config.innerHTML = '<h6>Personaliza el vinilo de la misma urna</h6><div class="urn-preview-shell"><img src="/images/urna-clasica.jpg" alt="Muestra de personalización de vinilo aplicada a la misma urna" loading="lazy"><svg class="urn-vinyl-art" viewBox="0 0 512 288" aria-hidden="true" style="filter:drop-shadow(0 1px 1px rgba(11,25,44,.45))"><g class="urn-vinyl-mark"><text x="256" y="237" text-anchor="middle" class="urn-vinyl-name" style="paint-order:stroke;stroke:rgba(11,25,44,.32);stroke-width:1.5px">Luna ♡</text><path d="M205 246 Q256 260 307 246" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><text x="256" y="270" text-anchor="middle" class="urn-vinyl-caption" style="paint-order:stroke;stroke:rgba(11,25,44,.32);stroke-width:1.5px">Fecha en que partió</text></g></svg></div><div class="vinyl-colors" role="group" aria-label="Color del vinilo de la misma urna">' + ['Plateado','Blanco','Negro','Dorado'].map(color => '<button type="button" class="color-swatch ' + (color === state.vinylExtraColor ? 'selected' : '') + '" data-vinyl-extra-color="' + color + '" aria-pressed="' + (color === state.vinylExtraColor) + '">' + color + '</button>').join('') + '</div><p class="vinyl-engrave-note">♡ En la urna grabaremos con amor el nombre de tu compañero y la fecha en que partió, en el color de vinilo que elijas.</p>';
      c.querySelector('.pcard-body').appendChild(config);
      // Los controles internos pertenecen al formulario de personalización, no al clic de selección de la tarjeta.
      config.addEventListener('click', e => e.stopPropagation());
      config.addEventListener('pointerdown', e => e.stopPropagation());
      config.querySelectorAll('[data-vinyl-extra-color]').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        state.vinylExtraColor = b.dataset.vinylExtraColor;
        updatePersonalizationPreviews();
        refreshExtraCards();
      }));
    }
    const tog = () => toggleExtra(x.id);
    c.onclick = e => { if (e.target.closest('.personalization-config,[data-qty-change],[data-vinyl-extra-color]')) return; tog(); };
    c.querySelectorAll('[data-qty-change]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); changeExtraQty(x.id, Number(b.dataset.qtyChange)); }));
    c.onkeydown = e => { if (!e.target.closest('.personalization-config,[data-qty-change],[data-vinyl-extra-color]')) cardKey(e, tog); };
    track.appendChild(c);
  });
  track.scrollLeft = left; extrasDirty = false; updatePersonalizationPreviews();
}
function extraQty(id) { return Math.max(0, Math.floor(Number(state.extraQuantities?.[id] ?? state[id + 'Qty']) || 0)); }
function showSelectionNotice(title, message, confirmText = 'Aceptar', cancelText = '') {
  return new Promise(resolve => {
    const dialog = document.createElement('dialog');
    dialog.className = 'nx-choice-dialog';
    const heading = document.createElement('h3'); heading.textContent = title;
    const body = document.createElement('p'); body.textContent = message;
    const actions = document.createElement('div'); actions.className = 'nx-choice-dialog-actions';
    const closeWith = value => { if (dialog.open) dialog.close(); dialog.remove(); resolve(value); };
    if (cancelText) {
      const no = document.createElement('button'); no.type = 'button'; no.className = 'btn btn-outline'; no.textContent = cancelText;
      no.addEventListener('click', () => closeWith(false)); actions.appendChild(no);
    }
    const yes = document.createElement('button'); yes.type = 'button'; yes.className = 'btn btn-dark'; yes.textContent = confirmText;
    yes.addEventListener('click', () => closeWith(true)); actions.appendChild(yes);
    dialog.append(heading, body, actions);
    dialog.addEventListener('cancel', e => { e.preventDefault(); closeWith(false); }, { once: true });
    dialog.addEventListener('click', e => { if (e.target === dialog) closeWith(false); });
    document.body.appendChild(dialog);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else { dialog.remove(); resolve(cancelText ? window.confirm(message) : (window.alert(message), true)); }
  });
}
function commitExtraQty(id, next) {
  state.extraQuantities = state.extraQuantities || {}; state.extraQuantities[id] = next;
  if (['plus','huella','cert'].includes(id)) state[id + 'Qty'] = next;
  state[id] = next > 0;
  refreshExtraCards(); updatePersonalizationPreviews(); updateTotal();
  if (id === 'plus' && next > 0 && !guided) requestAnimationFrame(() => { const target = $('frameWrap') || $('colorWrap'); target?.scrollIntoView({ behavior:'smooth', block:'start' }); });
}
function setExtraQty(id, qty) {
  const x = getExtra(id); if (!x || x.soldOut) { if (x && x.soldOut) INV.toast('Este detalle está agotado por ahora.'); return; }
  const max = x.id === 'vinilo-personalizado' ? 1 : (Number.isFinite(x.stock) ? Math.max(0, x.stock) : 99);
  const next = Math.max(0, Math.min(max, 99, Math.floor(Number(qty) || 0)));
  if (id === 'vinilo-personalizado' && next > 0 && extraQty('plus') > 0) {
    showSelectionNotice('Tu Paquete Plus ya incluye la personalización', 'El Paquete Plus ya contempla el vinilo premium en esta misma urna. No necesitas agregar “Personalización de vinil” por separado; así evitamos duplicar el concepto y cobrarlo dos veces.', 'Aceptar');
    return;
  }
  if (id === 'plus' && next > 0 && extraQty('vinilo-personalizado') > 0) {
    showSelectionNotice('¿Deseas mejorar al Paquete Plus?', 'La personalización de vinil que elegiste se aplica a esta misma urna. El Paquete Plus también la incluye y suma el cuadro con la fotografía de tu compañero y su marco. Si eliges “Sí”, cambiaremos tu selección actual por el Paquete Plus y retiraremos el cargo independiente de $100. Si eliges “No”, conservarás únicamente la personalización de vinil.', 'Sí, elegir Paquete Plus', 'No, conservar solo vinil').then(accepted => {
      if (!accepted) return;
      state.extraQuantities = state.extraQuantities || {};
      state.extraQuantities['vinilo-personalizado'] = 0;
      state['vinilo-personalizado'] = false;
      state.vinylExtraColor = 'Plateado';
      commitExtraQty('plus', next);
    });
    return;
  }
  commitExtraQty(id, next);
}
function changeExtraQty(id, delta) { setExtraQty(id, extraQty(id) + delta); }
function refreshExtraCards() {
  INV.extras().forEach(x => {
    if (x.soldOut && extraQty(x.id)) { state.extraQuantities[x.id] = 0; if (['plus','huella','cert'].includes(x.id)) state[x.id + 'Qty'] = 0; state[x.id] = false; }
    const qty = extraQty(x.id), c = [...$('extrasTrack').querySelectorAll('.pcard')].find(el => el.dataset.id === x.id); if (!c) return;
    c.classList.toggle('added', qty > 0); c.classList.toggle('soldout', x.soldOut); c.querySelector('.pcard-badge').hidden = !x.soldOut;
    c.querySelector('.pcard-cta').textContent = qty ? 'Agregado ✓' : 'Agregar';
    const out = c.querySelector('[data-qty-value]'); if (out) out.textContent = String(qty);
    c.querySelectorAll('[data-qty-change]').forEach(b => b.disabled = x.soldOut || (b.dataset.qtyChange === '-1' && qty === 0) || (b.dataset.qtyChange === '1' && Number.isFinite(x.stock) && qty >= x.stock));
    c.setAttribute('aria-pressed', qty > 0 ? 'true' : 'false');
    const config = c.querySelector('[data-vinyl-extra-config]'); if (config) config.hidden = !(qty > 0);
    c.querySelectorAll('[data-vinyl-extra-color]').forEach(b => { const selected = b.dataset.vinylExtraColor === state.vinylExtraColor; b.classList.toggle('selected', selected); b.setAttribute('aria-pressed', String(selected)); });
  });
  $('frameWrap').style.display='none'; $('colorWrap').style.display='none'; renderExtrasMain();
}
function toggleExtra(id) { setExtraQty(id, extraQty(id) ? 0 : 1); }
function renderExtras() {
  if (extrasDirty) buildExtraCards();
  refreshExtraCards();
  extrasCarousel.refresh();
}


/* ---------- Extras: secciones + pasos guiados ---------- */
function petNameLive(){const v=val('petName');return v==='—'?'Su nombre':v}
function vinylDateLive(){return fmtDate()!=='—'?fmtDate():'Fecha en que partió'}
function frameSVGnx(){
  const pal={Plateado:['#f4f6f8','#b9c0c9','#68717c'],Blanco:['#ffffff','#f1eee7','#c8c3b9'],Negro:['#777b82','#292c32','#090a0d'],Dorado:['#ffe4a0','#c99a43','#80521b']};
  const t=pal[state.frame]||pal.Plateado;
  const POS8=[{x:45,y:9},{x:185,y:9},{x:325,y:9},{x:24,y:235},{x:346,y:235},{x:45,y:461},{x:185,y:461},{x:325,y:461}];
  const deco=state.frameIcons.length?POS8.map((pos,i)=>{const id=state.frameIcons[i%state.frameIcons.length];return `<g transform="translate(${pos.x} ${pos.y}) scale(.5)" fill="${colorHex(state.frameIconColor)}">${FRAME_ICON_SVGS[id]||''}</g>`}).join(''):'';
  return `<svg viewBox="0 0 420 520" aria-hidden="true"><defs><linearGradient id="nxFmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset=".3" stop-color="${t[1]}"/><stop offset=".55" stop-color="${t[0]}"/><stop offset=".8" stop-color="${t[2]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient></defs><rect x="70" y="55" width="280" height="410" fill="none"/><rect x="34" y="19" width="352" height="482" fill="none" stroke="${t[2]}" stroke-width="30"/><rect x="48" y="33" width="324" height="454" fill="none" stroke="url(#nxFmg)" stroke-width="26"/><rect x="64" y="49" width="292" height="422" fill="none" stroke="${t[0]}" stroke-width="5"/>${deco}</svg>`;
}
function plusPreviewNx(){const u=getUrn(state.urnId);return `<div class="nx-plusprev"><div class="nx-miniframe">${state.animalImage?`<img class="pet" src="${esc(state.animalImage)}" alt="">`:''}${frameSVGnx()}</div>${u?`<img class="urnmini" src="${angleSrc(u,2)}" alt="">`:''}</div>`}
function vinilPreviewNx(color){const u=getUrn(state.urnId);return `<div class="nx-vinilprev"><img src="${u?angleSrc(u,2):'/images/urna-clasica.jpg'}" alt=""><div class="vname" style="color:${colorHex(color)}">${esc(petNameLive())} ♡<br><small>${esc(vinylDateLive())}</small></div></div>`}
function urnVinylNx(color){const u=getUrn(state.urnId);return `<div class="nx-urnprev"><img src="${u?angleSrc(u,2):'/images/urna-clasica.jpg'}" alt="Urna elegida con vinilo"><div class="vinyl" style="color:${colorHex(color)}"><b>${esc(petNameLive())} ♡</b><span>${esc(vinylDateLive())}</span></div></div>`}
function swatchesNx(cur,act,disabled){
  const bg={Plateado:'linear-gradient(135deg,#f4f6f8,#8f979f)',Blanco:'linear-gradient(135deg,#fff,#e8e2d4)',Negro:'linear-gradient(135deg,#555,#090a0d)',Dorado:'linear-gradient(135deg,#ffe4a0,#9C7A3C)'};
  return `<div class="nx-swatches">${['Plateado','Blanco','Negro','Dorado'].map(c=>`<button type="button" class="nx-swatch ${cur===c?'sel':''}" ${disabled===c?'disabled':''} data-act="${act}" data-v="${c}"><i style="background:${bg[c]}"></i>${c}</button>`).join('')}</div>`;
}
function renderExtrasMain(){
  const main=$('extrasMain'); if(!main)return;
  const plus=extraQty('plus')>0, vin=extraQty('vinilo-personalizado')>0;
  const plusX=getExtra('plus'), vinX=getExtra('vinilo-personalizado');
  const cardPlus=`<div class="nx-extra-card ${plus?'selcard':''}"><img src="/images/paquete-plus.jpg" alt="Paquete Plus: marcos con fotografía e íconos y urnas con vinilo" style="width:100%;height:118px;object-fit:cover;border-radius:14px;background:#F5EBD6"><h5>Paquete Plus</h5><p>Urna con vinilo premium y cuadro con fotografía e íconos.</p><div class="extra-qty"><span>+${money(plusX?plusX.price:500)} MXN</span>${plus?'<span class="nx-added">✓ Agregado</span>':''}</div>
  ${plus?`<div class="nx-minirow"><button type="button" class="nx-cardbtn" data-act="open-plus">Editar</button><button type="button" class="nx-cardbtn" data-act="remove-plus">Quitar</button></div>`:`<button type="button" class="nx-cardbtn" data-act="open-plus">${vin?'Cambiar a Paquete Plus':'Personalizar'}</button>`}</div>`;
  const cardVin=plus?'':`<div class="nx-extra-card ${vin?'selcard':''}">${vinilPreviewNx(state.vinylExtraColor)}<h5>Personalización de vinil</h5><p>Vinilo premium en la misma urna que elegiste.</p><div class="extra-qty"><span>+${money(vinX?vinX.price:100)} MXN</span>${vin?'<span class="nx-added">✓ Agregado</span>':''}</div>
  ${vin?`<div class="nx-minirow"><button type="button" class="nx-cardbtn" data-act="open-vinilo">Editar</button><button type="button" class="nx-cardbtn" data-act="remove-vinilo">Quitar</button></div>`:`<button type="button" class="nx-cardbtn" data-act="open-vinilo">Personalizar</button>`}</div>`;
  const rec=['huella','cert'].map(id=>{const x=getExtra(id);if(!x)return '';return `<div class="nx-extra-card" style="position:relative"><button type="button" class="nx-zoom" data-act="zoom-extra" data-v="${id}" aria-label="Ver ${esc(x.name)} en grande">⌕</button><img src="${esc(x.img)}" alt="" style="width:100%;height:105px;object-fit:cover;border-radius:12px"><h5>${esc(x.name)}</h5><p>${esc(x.desc)}</p><div class="extra-qty"><span>+${money(x.price)} MXN</span><button type="button" data-act="qty" data-v="${id}|-1" aria-label="Quitar">−</button><output>${extraQty(id)}</output><button type="button" data-act="qty" data-v="${id}|1" aria-label="Agregar">+</button></div></div>`}).join('');
  const u=getUrn(state.urnId);
  const chosen=INV.extras().filter(x=>extraQty(x.id)>0).map(x=>x.name+(extraQty(x.id)>1?' × '+extraQty(x.id):'')).join(', ');
  main.innerHTML=`<div class="nx-extrasec">Elige una opción de personalización (opcional)</div><div class="nx-extra-grid" style="${plus?'grid-template-columns:1fr':''}">${cardPlus}${cardVin}</div>
  <div class="nx-extrasec">Recuerdos adicionales</div><div class="nx-extra-grid">${rec}</div>
  ${state.animalImage?`<div class="nx-petonly"><img src="${esc(state.animalImage)}" alt="Tu compañero"></div>`:''}`;
  const sp=$('step3Pet');if(sp){if(state.animalImage){sp.src=state.animalImage;sp.hidden=false;localizeImg(sp)}else sp.hidden=true}
  main.querySelectorAll('img').forEach(localizeImg);
  renderGuided();
}
function openGuided(kind){
  guidedSnap={frame:state.frame,frameIcons:[...state.frameIcons],frameIconColor:state.frameIconColor,color:state.color,vinylExtraColor:state.vinylExtraColor};
  if(kind==='plus'&&extraQty('vinilo-personalizado')>0)state.color=state.vinylExtraColor;
  guided=kind;guidedStep=1;renderGuided();window.scrollTo({top:0,behavior:'smooth'});
}
function cancelGuided(){if(guidedSnap)Object.assign(state,guidedSnap);guided=null;renderGuided();refreshExtraCards();updatePersonalizationPreviews();updateTotal()}
function saveGuided(){
  if(guided==='plus'){
    if(state.frameIcons.length<1){alert('Selecciona al menos un icono y hasta un máximo de tres para el marco.');return}
    if(extraQty('vinilo-personalizado')>0)state.color=state.vinylExtraColor;
    guided=null;
    if(extraQty('vinilo-personalizado')>0)commitExtraQty('vinilo-personalizado',0);
    commitExtraQty('plus',1);
  }else{
    guided=null;commitExtraQty('vinilo-personalizado',1);
  }
  renderGuided();window.scrollTo({top:0,behavior:'smooth'});
}
function renderGuided(){
  const wrap=$('guidedWrap'); if(!wrap)return;
  const main=$('extrasMain'), nav=$('step3Nav');
  const phrase=document.querySelector('[data-step="3"] .field');
  if(!guided){wrap.hidden=true;wrap.innerHTML='';if(main)main.hidden=false;if(nav)nav.style.display='';if(phrase)phrase.style.display='none';return}
  if(main)main.hidden=true; if(nav)nav.style.display='none'; if(phrase)phrase.style.display='none';
  wrap.hidden=false;
  let h='';
  if(guided==='vinilo'){
    h=`<div class="nx-guidehead"><div class="nx-extrasec">Personalización de vinil</div><button type="button" class="nx-cancel" data-act="cancel">✕ Cancelar</button></div><div class="nx-guideprev">${urnVinylNx(state.vinylExtraColor)}</div><p class="nx-hint">Color del vinilo</p>${swatchesNx(state.vinylExtraColor,'sw-vinilo')}
    <p class="nx-hint">♡ En la urna grabaremos con amor el nombre de tu compañero y la fecha en que partió.</p>
    <button type="button" class="btn btn-dark" style="width:100%;margin-top:14px" data-act="save">Guardar personalización ✓</button><button type="button" class="btn btn-outline" style="width:100%;margin-top:10px" data-act="cancel">Cancelar</button>`;
  }else{
    const pills=`<div class="nx-guidepills">${['1. Marco','2. Íconos','3. Vinilo'].map((t,i)=>`<span class="${guidedStep===i+1?'act':''}">${t}</span>`).join('')}</div>`;
    const framePrev=`<div class="nx-guideprev"><div class="nx-frameprev">${state.animalImage?`<img class="photo" src="${esc(state.animalImage)}" alt="">`:''}${frameSVGnx()}</div></div>`;
    let body='';
    if(guidedStep===1)body=`${framePrev}<p class="nx-hint">Color del marco</p>${swatchesNx(state.frame,'sw-frame')}<button type="button" class="btn btn-dark" style="width:100%" data-act="step" data-v="2">Siguiente: Elegir íconos →</button>`;
    if(guidedStep===2)body=`${framePrev}<p class="nx-hint">Selecciona de 1 a 3 iconos para decorar el marco</p><div id="guidedIconPicker" class="frame-icon-picker">${FRAME_ICON_OPTIONS.map(o=>`<button type="button" class="frame-icon-option ${state.frameIcons.includes(o.id)?'selected':''}" data-act="icon" data-v="${o.id}" aria-pressed="${state.frameIcons.includes(o.id)}"><svg viewBox="0 0 100 100" fill="#26364a">${FRAME_ICON_SVGS[o.id]}</svg><span>${o.label}</span></button>`).join('')}</div><p class="nx-hint">Color de íconos</p>${swatchesNx(state.frameIconColor,'sw-icon',state.frame)}<button type="button" class="btn btn-dark" style="width:100%" data-act="step" data-v="3">Siguiente: Vinilo de urna →</button><button type="button" class="btn btn-outline" style="width:100%;margin-top:10px" data-act="step" data-v="1">Atrás</button>`;
    if(guidedStep===3)body=`<div class="nx-guideprev">${urnVinylNx(state.color)}</div><p class="nx-hint">Color del vinilo premium de la urna</p>${swatchesNx(state.color,'sw-plus-vinilo')}<p class="nx-hint">♡ Nombre y fecha en que partió, en el color que elijas.</p><button type="button" class="btn btn-dark" style="width:100%;margin-top:14px" data-act="save">Guardar personalización ✓</button><button type="button" class="btn btn-outline" style="width:100%;margin-top:10px" data-act="step" data-v="2">Atrás</button>`;
    h=`<div class="nx-guidehead"><div class="nx-extrasec">Paquete Plus · Pasos guiados</div><button type="button" class="nx-cancel" data-act="cancel">✕ Cancelar</button></div>${pills}${body}<button type="button" class="btn btn-outline" style="width:100%;margin-top:10px" data-act="cancel">Cancelar</button>`;
  }
  wrap.innerHTML=h;
  wrap.querySelectorAll('img').forEach(localizeImg);
}
function openExtraModal(id){
  const x=getExtra(id); if(!x)return;
  let dlg=$('nxExtraModal'); if(!dlg){dlg=document.createElement('dialog');dlg.id='nxExtraModal';dlg.className='nx-urn-modal';document.body.appendChild(dlg);dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});}
  dlg.innerHTML=`<button type="button" class="btn btn-outline" style="float:right" id="nxExtraClose" aria-label="Cerrar">×</button><h3 style="font:600 26px 'Playfair Display',serif;margin:8px 0 2px">${esc(x.name)}</h3><p style="color:#6d5c48;margin:0">${esc(x.desc)}</p><div class="nx-zoomstage"><img id="nxExtraImg" src="${esc(x.img)}" alt="${esc(x.name)}"><span class="nx-zoomhint">⌕ Toca para acercar</span></div><div class="nx-pricegold">+${money(x.price)} MXN</div><button type="button" class="btn btn-dark" style="width:100%" id="nxExtraOk">Cerrar</button>`;
  dlg.querySelectorAll('img').forEach(localizeImg);
  let z=1; $('nxExtraImg').onclick=e=>{z=z>1?1:2;e.currentTarget.style.transform='scale('+z+')'};
  $('nxExtraClose').onclick=()=>dlg.close(); $('nxExtraOk').onclick=()=>dlg.close();
  if(!dlg.open)dlg.showModal();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]'); if(!b)return;
  const act=b.dataset.act,v=b.dataset.v;
  if(act==='open-plus')openGuided('plus');
  else if(act==='open-vinilo')openGuided('vinilo');
  else if(act==='remove-plus')commitExtraQty('plus',0);
  else if(act==='remove-vinilo')commitExtraQty('vinilo-personalizado',0);
  else if(act==='zoom-extra'){e.stopPropagation();openExtraModal(v)}
  else if(act==='qty'){const[id,d]=v.split('|');changeExtraQty(id,+d)}
  else if(act==='cancel')cancelGuided();
  else if(act==='save')saveGuided();
  else if(act==='step'){if(+v===3&&state.frameIcons.length<1){alert('Selecciona al menos un icono.');return}guidedStep=+v;renderGuided();window.scrollTo({top:0,behavior:'smooth'})}
  else if(act==='sw-frame'){state.frame=v;if(state.frameIconColor===v)state.frameIconColor=({Plateado:'Negro',Blanco:'Negro',Negro:'Blanco',Dorado:'Negro'})[v];renderGuided();updatePersonalizationPreviews()}
  else if(act==='sw-icon'){if(v!==state.frame){state.frameIconColor=v;renderGuided();updatePersonalizationPreviews()}}
  else if(act==='sw-vinilo'){state.vinylExtraColor=v;renderGuided();updatePersonalizationPreviews()}
  else if(act==='sw-plus-vinilo'){state.color=v;renderGuided();updatePersonalizationPreviews()}
  else if(act==='icon'){if(state.frameIcons.includes(v))state.frameIcons=state.frameIcons.filter(x=>x!==v);else if(state.frameIcons.length>=3){alert('Puedes elegir máximo tres iconos.');return}else state.frameIcons.push(v);renderGuided();updatePersonalizationPreviews()}
});

/* ---------- Totales ---------- */
function calcBase() {
  if (isCom()) return comPrice()[state.weight] || 0;
  const u = getUrn(state.urnId);
  return (u && u.prices[state.weight]) || 0;
}
function extraPrice(id) { return getExtra(id).price; }
function subtotal() { return calcBase() + (isCom() ? 0 : INV.extras().reduce((sum, x) => sum + extraQty(x.id) * x.price, 0)); }
function appliedDiscount() { return workerMode ? Math.min(subtotal(), Math.max(0, Number(state.discountAmount) || 0)) : 0; }
function total() { return Math.max(0, subtotal() - appliedDiscount()); }
function updateTotal() { $('runningTotal3').textContent = 'Total: ' + money(total()) + ' MXN'; updatePayNote(); }
function extrasList() {
  if (isCom()) return [];
  return [...INV.extras().filter(x => extraQty(x.id) > 0).map(x => `${extraQty(x.id)}x ${x.name} (+${money(extraQty(x.id) * x.price)} MXN)`), state.plus ? `Color del marco incluido: ${state.frame}` : null, state.plus && state.frameIcons.length ? `Iconos del marco: ${state.frameIcons.map(id => FRAME_ICON_OPTIONS.find(x => x.id === id)?.label || id).join(", ")}` : null, state.plus && state.frameIcons.length ? `Color de los iconos: ${state.frameIconColor}` : null, state.plus ? `Vinilo premium de la urna incluida: ${state.color}` : null, extraQty('vinilo-personalizado') > 0 ? `Color del vinilo de la urna: ${state.vinylExtraColor}` : null].filter(Boolean);
}
function colorHex(color) { return ({ Plateado: '#aeb4bd', Blanco: '#f7f5ef', Negro: '#171719', Dorado: '#c69a45' })[color] || '#aeb4bd'; }
const FRAME_ICON_OPTIONS = [
  ['perro','Perro'],['gato','Gato'],['conejo','Conejo'],['tortuga','Tortuga'],
  ['pato','Pato'],['pajaro','Pájaro'],['pez','Pez'],['pollito','Pollito'],
  ['huella','Huella'],['planta','Planta'],['rosa','Rosa'],['girasol','Girasol'],
  ['hueso','Hueso'],['pelota','Pelota'],['moño','Moño'],['osito','Osito'],
  ['corazon','Corazón'],['collar','Collar'],['plato','Plato'],['casita','Casita']
].map(([id,label]) => ({id,label}));

// Dibujos vectoriales internos (viewBox común 0 0 100 100): no dependen de sprites externos,
// símbolos incompletos ni referencias <use> que algunos navegadores móviles recortan.
const FRAME_ICON_SVGS = {
  perro:'<path d="M14 43 8 36 8 28 18 32 29 34 43 31 53 23 62 17 70 20 74 28 84 29 94 35 91 43 80 46 76 56 69 62 65 78 69 88 60 90 54 84 54 67 42 66 35 62 29 69 24 84 27 90 17 90 13 84 16 68 20 55 18 48Z"/><path d="M66 18 72 8 78 20Z"/>',
  gato:'<path d="M24 91Q14 84 16 68Q17 54 27 43L25 12 43 28 58 25 77 8 76 39Q88 52 84 69Q82 84 69 91H43Q31 91 24 91Z"/><path d="M18 72Q3 70 8 52Q13 39 25 43Q35 47 27 56Q19 61 18 72Z"/>',
  conejo:'<path d="M30 42Q21 19 27 8Q32 3 38 13L49 39Q57 34 68 39Q87 45 89 64Q91 83 73 90H39Q18 87 13 70Q9 54 30 42Z"/><path d="M50 37Q42 10 53 5Q62 3 65 17L68 39Z"/>',
  tortuga:'<ellipse cx="50" cy="55" rx="31" ry="27"/><circle cx="50" cy="16" r="10"/><path d="M23 37 9 28 6 35 18 48ZM77 37 91 28 94 35 82 48ZM27 75 15 88 23 94 39 82ZM73 75 85 88 77 94 61 82Z"/>',
  pato:'<path d="M12 60Q22 48 42 49Q48 35 44 25Q42 11 57 10Q72 10 72 27Q72 37 65 44Q80 45 88 55L98 59 87 66 73 64Q67 84 46 88Q21 92 12 76L5 68Z"/>',
  pajaro:'<path d="M12 67Q24 50 43 34Q54 18 69 21Q84 24 85 40Q85 55 72 63Q60 72 42 68L28 88 22 88 27 68Z"/><path d="M79 31 96 37 80 42Z"/><path d="M45 68 40 88 48 88 54 70Z"/>',
  pez:'<path d="M8 50Q27 19 61 30Q74 34 83 43L97 31 95 50 97 69 83 57Q72 67 60 71Q27 81 8 50Z"/><circle cx="67" cy="45" r="4" fill="#fff"/>',
  pollito:'<circle cx="51" cy="54" r="32"/><circle cx="45" cy="20" r="16"/><path d="M59 18 76 24 60 31Z"/><path d="M19 82 10 93 38 91 44 79ZM61 79 67 92 91 93 78 80Z"/>',
  huella:'<ellipse cx="50" cy="68" rx="24" ry="20"/><ellipse cx="20" cy="37" rx="10" ry="15" transform="rotate(-24 20 37)"/><ellipse cx="42" cy="23" rx="10" ry="15"/><ellipse cx="65" cy="23" rx="10" ry="15"/><ellipse cx="83" cy="39" rx="10" ry="15" transform="rotate(24 83 39)"/>',
  planta:'<path d="M47 91H55V52Q70 29 85 31Q83 51 57 60V70Q75 49 93 53Q88 76 57 79V91Z"/><path d="M47 63Q25 48 9 53Q14 76 47 79V91H55V49Q42 13 25 8Q22 35 47 55Z"/>',
  rosa:'<path d="M48 43Q28 37 32 22Q36 8 50 16Q58 2 71 13Q85 25 66 40Q57 48 48 43Z"/><path d="M49 43H56V91H49Z"/><path d="M51 67Q29 49 17 58Q25 79 51 76ZM55 79Q73 57 88 65Q80 86 55 88Z"/>',
  girasol:'<g><ellipse cx="50" cy="17" rx="8" ry="13"/><ellipse cx="50" cy="83" rx="8" ry="13"/><ellipse cx="17" cy="50" rx="13" ry="8"/><ellipse cx="83" cy="50" rx="13" ry="8"/><ellipse cx="25" cy="25" rx="8" ry="13" transform="rotate(-45 25 25)"/><ellipse cx="75" cy="25" rx="8" ry="13" transform="rotate(45 75 25)"/><ellipse cx="25" cy="75" rx="8" ry="13" transform="rotate(45 25 75)"/><ellipse cx="75" cy="75" rx="8" ry="13" transform="rotate(-45 75 75)"/><circle cx="50" cy="50" r="23"/></g><path d="M47 72H53V97H47Z"/>',
  hueso:'<path d="M27 31Q15 31 12 21Q8 8 20 5Q29 3 35 14H65Q71 3 81 5Q94 8 88 21Q85 31 73 31V69Q85 69 88 79Q94 92 81 95Q71 97 65 86H35Q29 97 19 95Q6 92 12 79Q15 69 27 69Z"/>',
  pelota:'<circle cx="50" cy="50" r="43"/><path d="M41 31 59 31 66 48 50 60 34 48Z" fill="#fff"/><path d="M50 7 59 17 59 31H41V17ZM8 35 22 31 34 48 26 65 12 65ZM92 35 78 31 66 48 74 65 88 65ZM26 65 34 48 50 60 50 82 38 91 22 79ZM74 65 66 48 50 60 50 82 62 91 78 79Z" fill="none" stroke="#fff" stroke-width="5"/>',
  moño:'<path d="M45 42Q21 17 8 26Q1 38 17 55L43 60 32 94 49 76 57 76 69 94 59 60 84 55Q100 38 91 26Q77 17 55 42Z"/><rect x="39" y="37" width="22" height="29" rx="7" fill="#fff"/>',
  osito:'<circle cx="25" cy="20" r="15"/><circle cx="75" cy="20" r="15"/><circle cx="50" cy="40" r="29"/><ellipse cx="50" cy="76" rx="25" ry="20"/><ellipse cx="17" cy="73" rx="12" ry="18" transform="rotate(28 17 73)"/><ellipse cx="83" cy="73" rx="12" ry="18" transform="rotate(-28 83 73)"/><ellipse cx="31" cy="93" rx="17" ry="8"/><ellipse cx="69" cy="93" rx="17" ry="8"/>',
  corazon:'<path d="M50 88 14 54Q2 42 14 23Q27 7 43 19L50 26 57 19Q73 7 86 23Q98 42 86 54Z"/>',
  collar:'<path d="M12 23Q50 47 88 23L82 40Q50 61 18 40Z"/><rect x="42" y="37" width="16" height="18" rx="3"/><circle cx="50" cy="65" r="7"/>',
  plato:'<path d="M12 45Q50 57 88 45L80 79Q50 91 20 79Z"/><ellipse cx="50" cy="44" rx="39" ry="12"/><path d="M21 41Q30 24 48 31Q64 20 79 39Q68 49 50 45Q31 51 21 41Z"/>',
  casita:'<path d="M7 46 50 8 93 46 86 54 50 22 14 54Z"/><path d="M20 48H80V92H58V66H42V92H20Z"/><path d="M67 15H80V35H67Z"/>'
};
function renderFrameIconPicker() {
  const picker = $('frameIconPicker'); if (!picker) return;
  picker.innerHTML = FRAME_ICON_OPTIONS.map(icon => `<button type="button" class="frame-icon-option ${state.frameIcons.includes(icon.id)?'selected':''}" data-frame-icon="${icon.id}" aria-pressed="${state.frameIcons.includes(icon.id)}" aria-label="${icon.label}" title="${icon.label}"><svg viewBox="0 0 100 100" role="img" aria-hidden="true" style="color:#26364a">${FRAME_ICON_SVGS[icon.id]}</svg><span>${icon.label}</span></button>`).join('');
  const colors = $('frameIconColorRow');
  if (colors) colors.querySelectorAll('[data-frame-icon-color]').forEach(b => {
    const same = b.dataset.frameIconColor === state.frame;
    const selected = b.dataset.frameIconColor === state.frameIconColor;
    b.disabled = same; b.classList.toggle('selected',selected); b.classList.toggle('unavailable',same);
    b.setAttribute('aria-pressed',String(selected)); b.setAttribute('aria-disabled',String(same));
  });
}
function updatePersonalizationPreviews() {
  const frameShell = $('plusFramePreviewShell');
  const framePalette = {
    Plateado: ['#f4f6f8','#b9c0c9','#68717c'],
    Blanco: ['#ffffff','#f1eee7','#c8c3b9'],
    Negro: ['#777b82','#292c32','#090a0d'],
    Dorado: ['#ffe4a0','#c99a43','#80521b']
  };
  if (frameShell) {
    const tones = framePalette[state.frame] || framePalette.Plateado;
    frameShell.style.setProperty('--frame-light', tones[0]);
    frameShell.style.setProperty('--frame-mid', tones[1]);
    frameShell.style.setProperty('--frame-dark', tones[2]);
  }
  const vinylPalette = {Plateado:'#aeb4bd',Blanco:'#e9e6df',Negro:'#171719',Dorado:'#c69a45'};
  document.querySelectorAll('.urn-preview-shell').forEach(shell => {
    const isExtra = !!shell.closest('[data-vinyl-extra-config]');
    shell.style.setProperty('--vinyl-color', vinylPalette[isExtra ? state.vinylExtraColor : state.color] || vinylPalette.Plateado);
  });
  // El grabado de la urna lleva el nombre y la fecha en que partió;
  // si aún no se capturan, se muestra el ejemplo.
  const engraveNameVal = val('petName');
  const engraveName = (engraveNameVal && engraveNameVal !== '—') ? engraveNameVal.slice(0, 20) : 'Luna';
  const engraveDate = fmtDate() !== '—' ? fmtDate() : 'Fecha en que partió';
  document.querySelectorAll('.urn-vinyl-art').forEach(svg => {
    const nameEl = svg.querySelector('.urn-vinyl-name');
    const capEl = svg.querySelector('.urn-vinyl-caption');
    if (nameEl) nameEl.textContent = engraveName + ' ♡';
    if (capEl) capEl.textContent = engraveDate;
  });
  const frameGroup = $('frameDecorations');
  if (frameGroup) {
    const POS8=[{x:50,y:14},{x:190,y:14},{x:330,y:14},{x:29,y:240},{x:351,y:240},{x:50,y:466},{x:190,y:466},{x:330,y:466}];
    frameGroup.innerHTML = state.frameIcons.length ? POS8.map((p,i) => {
      const id = state.frameIcons[i % state.frameIcons.length];
      return p ? `<g transform="translate(${p.x} ${p.y}) scale(.40)" fill="${colorHex(state.frameIconColor)}">${FRAME_ICON_SVGS[id]||''}</g>` : '';
    }).join('') : '';
  }
  document.querySelectorAll('[data-frame-color]').forEach(b => { const on=b.dataset.frameColor===state.frame;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on)); });
  document.querySelectorAll('[data-color]').forEach(b => { const on=b.dataset.color===state.color;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on)); });
  document.querySelectorAll('[data-vinyl-extra-color]').forEach(b => { const on=b.dataset.vinylExtraColor===state.vinylExtraColor;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on)); });
  renderFrameIconPicker();
}
function updatePriceLabels() {
  const all = getUrns().filter(u => !u.soldOut).flatMap(u => Object.values(u.prices));
  if (all.length) {
    const label='Comenzar →';
    $('priceIndividual').textContent = 'Desde ' + money(Math.min(...all)) + ' MXN';
    const action=document.querySelector('[data-service="individual"]'); if(action) action.textContent=label;
  }
  const c = Object.values(comPrice());
  $('priceCom').textContent = money(Math.min(...c)) + ' – ' + money(Math.max(...c)) + ' MXN';
}

/* ---------- Pago (solo Modo Trabajador) ---------- */
function paymentInfo() {
  const t = total(); const label = state.paymentStatus; let paid = 0;
  if (label === 'Pago liquidado') paid = t;
  else if (label === 'Pago del 50%') paid = Math.round(t / 2);
  else if (label === 'Otro') paid = Math.max(0, Number(state.paymentOther) || 0);
  return { label, total: t, paid, balance: Math.max(t - paid, 0), over: paid > t };
}
function paymentLabel() {
  const p = paymentInfo();
  return p.label === 'Otro' ? `Otro — abonó ${money(p.paid)} MXN` : p.label;
}
function updatePayNote() {
  const n = $('payNote'); if (!n) return;
  const p = paymentInfo();
  n.textContent = `Total ${money(p.total)} · Abonado ${money(p.paid)} · Saldo ${money(p.balance)} MXN` + (p.over ? ' (el abono supera el total)' : '');
}

/* ---------- Mensajes de WhatsApp ---------- */
function speciesLabel() { return ['ave','pez','otro'].includes(state.species) ? (state.otherSpecies || (state.species === 'ave' ? 'Ave' : state.species === 'pez' ? 'Pez' : 'Otro')) : state.species ? state.species.charAt(0).toUpperCase() + state.species.slice(1) : '—'; }
function petColorLabel() { return state.petColor === 'Otro' ? (state.petColorOther.trim() || 'Otro') : state.petColor ? animalColorLabel(state.petColor) : '—'; }
function fmtDate() { const v = $('petDate')?.value; return v ? CERT.formatDate(v) : '—'; }
function mapsLink(a) { return a && a !== '—' ? 'https://maps.google.com/?q=' + encodeURIComponent(a) : ''; }
function normalizePhone(raw) {
  const d = String(raw || '').replace(/\D/g, '');
  if (d.length === 10) return '52' + d;
  return d;
}
function nowStamp() {
  return new Date().toLocaleString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
}

/* ---------- Número de pedido ----------
   Se crea automáticamente y al azar, una sola vez por pedido (cada vez
   que se abre la página). No se muestra en pantalla: solo aparece en el
   mensaje de WhatsApp que envía el cliente, en los textos que envía el
   trabajador y en la nota de remisión en PDF. Así cada pedido queda
   identificado con un número único que no se repite y que nadie puede
   adivinar para entrar a un pedido que no es el suyo. */
let orderNumber = '';
function getOrderNumber() {
  if (orderNumber) return orderNumber;
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sin 0/O ni 1/I/L, para no confundir al dictarlo
  const bytes = new Uint8Array(8);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  const code = Array.from(bytes, b => alphabet[b % alphabet.length]).join('');
  orderNumber = 'NXT-' + code.slice(0, 4) + '-' + code.slice(4);
  return orderNumber;
}

function buildMessage(audience) {
  const urn = getUrn(state.urnId);
  const serviceName = isCom() ? 'Cremación Comunitaria' : 'Cremación Individual';
  const ex = extrasList();
  const breedTxt = state.breed && state.breed !== 'No especificada' ? ' / ' + state.breed : '';
  const discount = appliedDiscount();
  const discountLines = discount > 0 ? [`*Descuento:* -${money(discount)} MXN${state.discountReason.trim() ? ' · ' + state.discountReason.trim() : ''}`] : [];
  const noteLines = state.additionalNote.trim() ? [`*Nota adicional:* ${state.additionalNote.trim()}`] : [];

  if (audience === 'grupo') {
    const p = paymentInfo();
    const lines = [
      '*🐾 NUEVA ORDEN — NEXTLI*',
      `*Número de pedido:* ${getOrderNumber()}`,
      `_Capturada en Modo Trabajador · ${nowStamp()}_`,
      '------------------------------',
      '*SERVICIO*',
      `*Servicio:* ${serviceName}`,
      ...(isCom() ? [] : [`*Urna:* ${urn?.name || '—'}`]),
      `*Tamaño / peso:* ${SIZE_LABEL[state.weight] || '—'}`,
      `*Adicionales:* ${ex.length ? '' : 'Ninguno'}`,
      ...ex.map(x => `   • ${x}`),
      '',
      '*MASCOTA*',
      `*Nombre:* ${val('petName')}`,
      `*Especie / raza:* ${speciesLabel()}${breedTxt}`,
      `*Color:* ${petColorLabel()}`,
      `*Edad:* ${val('petAge')}`,
      `*Fecha de defunción:* ${fmtDate()}`,
      `*Frase:* ${val('farewellPhrase')}`,
      ...noteLines,
      ...discountLines,
      '',
      '*CLIENTE*',
      `*Propietario:* ${val('ownerName')}`,
      `*Teléfono:* ${val('ownerPhone')}`,
      `*Dirección:* ${val('ownerAddress')}`
    ];
    const ml = mapsLink(val('ownerAddress')); if (ml) lines.push(`*Mapa:* ${ml}`);
    lines.push('',
      '*COBRO*',
      `*Total:* ${money(p.total)} MXN`,
      `*Estado del pago:* ${p.label === 'Otro' ? 'Otro (monto manual)' : p.label}`,
      `*Abonado:* ${money(p.paid)} MXN`,
      `*Saldo pendiente:* ${money(p.balance)} MXN${p.over ? ' ⚠️ (el abono supera el total)' : ''}`);
    return lines.join('\n');
  }

  let m = `*LEVANTAMIENTO DE ORDEN — NEXTLI*
*Número de pedido:* ${getOrderNumber()}
------------------------------
*Servicio:* ${serviceName}
*Mascota:* ${val('petName')}
*Especie / raza:* ${speciesLabel()}${breedTxt}
*Color:* ${petColorLabel()}
*Edad:* ${val('petAge')}
${isCom() ? '' : `*Urna:* ${urn?.name || '—'}\n`}*Tamaño / peso:* ${SIZE_LABEL[state.weight] || '—'}
*Adicionales:* ${ex.join(', ') || 'Ninguno'}
${discountLines.join('\n')}${discountLines.length ? '\n' : ''}*Total estimado:* ${money(total())} MXN

*DATOS DEL CLIENTE*
*Propietario:* ${val('ownerName')}
*Teléfono:* ${val('ownerPhone')}
*Dirección:* ${val('ownerAddress')}
*Fecha de defunción:* ${fmtDate()}
*Frase:* ${val('farewellPhrase')}${noteLines.length ? '\n' + noteLines.join('\n') : ''}`;

  if (audience === 'recibo') { // trabajador → cliente: incluye su estado de pago
    const p = paymentInfo();
    m += `\n\n*PAGO:* ${p.label}\n*Abonado:* ${money(p.paid)} MXN\n*Saldo pendiente:* ${money(p.balance)} MXN`;
  }
  if (audience === 'cliente' || audience === 'recibo') {
    m = '*NOTA DE TU SOLICITUD NEXTLI*\n\n' + m + '\n\nGuarda tu número de pedido *' + getOrderNumber() + '* para preguntar por el estado de tu servicio.\n\nGracias por confiarnos a tu compañero en un momento tan especial. Estamos contigo. 🤍';
  }
  return m;
}


/* ---------- Nota de remisión desde el mensaje del cliente ----------
   Solo Modo Trabajador: el cliente llena los pasos y envía su solicitud
   por WhatsApp (buildMessage('cliente')). Aquí se pega ese mensaje y se
   identifica todo lo que trae —número de pedido, servicio, animal
   seleccionado con su imagen, urna, complementos y datos— para rellenar
   el estado como si se hubiera capturado, sin volver a teclearlo.
   Lo que no se pueda identificar se avisa con honestidad, sin inventar. */
function normTxt(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function parseMoneyTxt(s) {
  const m = String(s || '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  return m ? Math.round(Number(m[0])) : null;
}
function parseDateTxt(s) {
  const t = String(s || '').trim();
  let m = t.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[1] + '-' + m[2] + '-' + m[3];
  m = t.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
  const meses = { enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06', julio: '07', agosto: '08', septiembre: '09', setiembre: '09', octubre: '10', noviembre: '11', diciembre: '12' };
  m = normTxt(t).match(/(\d{1,2}) de ([a-z]+) de (\d{4})/);
  if (m && meses[m[2]]) return m[3] + '-' + meses[m[2]] + '-' + m[1].padStart(2, '0');
  return '';
}
function clientMessageFields(text) {
  const fields = {};
  let lastLabel = '';
  String(text || '').split(/\r?\n/).forEach(raw => {
    const line = raw.replace(/[*_~]/g, '').trim();
    if (!line) return;
    const bullet = line.match(/^[•\-–]\s*(.+)$/);
    if (bullet && lastLabel === 'adicionales') {
      fields.adicionales = (fields.adicionales ? fields.adicionales + ', ' : '') + bullet[1].trim();
      return;
    }
    const m = line.match(/^([^:]{2,40}):\s*(.*)$/);
    if (!m) return;
    const label = normTxt(m[1].replace(/^[^\p{L}]+/u, ''));
    if (!label) return;
    lastLabel = label;
    if (!(label in fields) || fields[label] === '' || fields[label] === '—') fields[label] = m[2].trim();
  });
  return fields;
}
const BREED_ALIASES = { cocker: 'cocker_spaniel', schnauzer: 'schnauzer_miniatura', yorkshire: 'yorkshire_terrier', bengali: 'bengala', chihuahueno: 'chihuahua', 'gato domestico': '', 'sin raza': '', mestizo: '' };
function resolveAnimal(speciesTxt, breedTxt, colorTxt) {
  const sp = normTxt(speciesTxt), br = normTxt(breedTxt), col = normTxt(colorTxt);
  const choices = [];
  const seen = new Set();
  ANIMAL_IMAGES.forEach(x => { const k = animalChoiceKey(x); if (!seen.has(k)) { seen.add(k); choices.push(x); } });
  let item = null;
  if (br && br !== 'no especificada') {
    item = choices.find(x => normTxt(animalLabel(x.breed)) === br)
      || choices.find(x => BREED_ALIASES[br] !== undefined && x.breed === BREED_ALIASES[br] && normTxt(animalLabel(x.animal)) === sp)
      || choices.find(x => x.breed && normTxt(animalLabel(x.breed)).includes(br));
  }
  if (!item && sp) {
    // Especie/raza como «Periquito / Australiano», «Conejo / Lop» o solo «Conejo».
    item = choices.find(x => normTxt(animalLabel(x.animal)) === sp && (!br || normTxt(animalLabel(x.breed)) === br))
      || choices.find(x => normTxt(animalLabel(x.animal)) === br)
      || choices.find(x => normTxt(animalLabel(x.animal)) === sp && !x.breed);
  }
  if (!item) return null;
  const images = ANIMAL_IMAGES.filter(x => animalChoiceKey(x) === animalChoiceKey(item));
  const image = col ? images.find(x => normTxt(animalColorLabel(x.color)) === col) : null;
  return { item, image: image || null };
}
function parseClientMessage(text) {
  const clean = String(text || '').replace(/[*_~]/g, '');
  const f = clientMessageFields(text);
  const get = (...labels) => { for (const l of labels) { const v = f[normTxt(l)]; if (v && v !== '—') return v; } return ''; };
  const data = { extras: {}, frameIcons: [] };
  const identified = [], missing = [], warnings = [];
  const order = clean.toUpperCase().match(/NXT-[A-Z0-9]{4}-[A-Z0-9]{4}/);
  data.orderNumber = order ? order[0] : '';
  if (data.orderNumber) identified.push('Número de pedido ' + data.orderNumber); else missing.push('número de pedido (NXT-XXXX-XXXX)');
  const serviceTxt = normTxt(get('Servicio'));
  data.service = serviceTxt.includes('comunitaria') ? 'comunitaria' : serviceTxt.includes('individual') ? 'individual' : '';
  if (data.service) identified.push('Servicio: cremación ' + data.service); else missing.push('servicio (individual o comunitaria)');
  data.petName = get('Mascota', 'Nombre');
  if (data.petName) identified.push('Compañero: ' + data.petName); else missing.push('nombre de la mascota');
  const speciesBreed = get('Especie / raza', 'Especie', 'Raza');
  const parts = speciesBreed.split('/').map(s => s.trim()).filter(Boolean);
  data.speciesTxt = parts[0] || ''; data.breedTxt = parts[1] || '';
  data.colorTxt = get('Color');
  const animal = resolveAnimal(data.speciesTxt, data.breedTxt, data.colorTxt);
  data.animal = animal;
  if (animal) {
    const label = animal.item.breed ? animalLabel(animal.item.breed) : animalLabel(animal.item.animal);
    identified.push('Animal seleccionado: ' + label + (data.colorTxt ? ' · ' + data.colorTxt : ''));
    if (data.colorTxt && !animal.image) warnings.push('El color «' + data.colorTxt + '» no coincide con una imagen del catálogo; la nota irá sin la foto del animal.');
    if (!data.colorTxt) missing.push('color del animal');
  } else if (speciesBreed) {
    missing.push('animal del catálogo («' + speciesBreed + '» no se identificó; quedará como animal personalizado, sin imagen)');
    if (!data.colorTxt) missing.push('color del animal');
  } else missing.push('especie / raza del animal');
  data.age = get('Edad');
  if (!data.age) missing.push('edad de la mascota');
  const weightTxt = normTxt(get('Tamaño / peso', 'Tamaño', 'Peso'));
  data.weight = weightTxt.includes('extra grande') || weightTxt.includes('mas de 45') ? 'xl'
    : weightTxt.includes('grande') || weightTxt.includes('26 45') ? 'grande'
    : weightTxt.includes('mediano') || weightTxt.includes('11 25') ? 'mediano'
    : weightTxt.includes('chico') || weightTxt.includes('0 10') ? 'chico' : '';
  if (data.weight) identified.push('Tamaño / peso: ' + SIZE_LABEL[data.weight]); else missing.push('tamaño / peso');
  data.urnName = get('Urna');
  data.urn = data.urnName ? getUrns().find(u => normTxt(u.name) === normTxt(data.urnName)) || getUrns().find(u => normTxt(data.urnName).includes(normTxt(u.name))) : null;
  if (data.service !== 'comunitaria') {
    if (data.urn) identified.push('Urna: ' + data.urn.name);
    else missing.push('urna' + (data.urnName ? ' («' + data.urnName + '» no está en el inventario actual)' : ''));
  }
  // Complementos: se buscan por nombre en todo el texto, porque la línea
  // «Adicionales» trae comas también dentro de los iconos del marco.
  const extrasTxt = get('Adicionales');
  if (data.service !== 'comunitaria' && extrasTxt && normTxt(extrasTxt) !== 'ninguno') {
    INV.extras().forEach(x => {
      const re = new RegExp('(\\d+)\\s*x\\s*' + x.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      const m = clean.match(re);
      if (m) { data.extras[x.id] = Number(m[1]); identified.push('Complemento: ' + m[1] + 'x ' + x.name); }
    });
    const grab = re => { const m = clean.match(re); return m ? m[1].trim() : ''; };
    data.frame = grab(/Color del marco incluido:\s*([A-Za-zÁÉÍÓÚáéíóú]+)/i);
    data.color = grab(/Vinilo premium de la urna incluida:\s*([A-Za-zÁÉÍÓÚáéíóú]+)/i);
    data.vinylExtraColor = grab(/Color del vinilo de la urna:\s*([A-Za-zÁÉÍÓÚáéíóú]+)/i);
    data.frameIconColor = grab(/Color de los iconos:\s*([A-Za-zÁÉÍÓÚáéíóú]+)/i);
    const iconsTxt = grab(/Iconos del marco:\s*(.+?)(?=,\s*Color de los iconos:|\n|$)/i);
    if (iconsTxt) data.frameIcons = iconsTxt.split(',').map(s => s.trim()).map(label => FRAME_ICON_OPTIONS.find(o => normTxt(o.label) === normTxt(label))?.id).filter(Boolean).slice(0, 3);
    if (data.frame) identified.push('Color del marco: ' + data.frame);
    if (data.frameIcons.length) identified.push('Iconos del marco: ' + data.frameIcons.map(id => FRAME_ICON_OPTIONS.find(o => o.id === id)?.label).join(', '));
    if (data.color) identified.push('Vinilo premium de la urna: ' + data.color);
    if (data.vinylExtraColor) identified.push('Color del vinilo de la urna: ' + data.vinylExtraColor);
  }
  const discountTxt = get('Descuento');
  if (discountTxt) {
    data.discountAmount = Math.abs(parseMoneyTxt(discountTxt) || 0);
    data.discountReason = (discountTxt.split('·')[1] || '').trim();
    if (data.discountAmount) identified.push('Descuento: -' + money(data.discountAmount) + ' MXN');
  }
  data.totalMsg = parseMoneyTxt(get('Total estimado', 'Total'));
  data.ownerName = get('Propietario', 'Tutor', 'Cliente');
  if (data.ownerName) identified.push('Tutor: ' + data.ownerName); else missing.push('nombre del tutor');
  data.ownerPhone = get('Teléfono', 'Telefono', 'WhatsApp');
  if (data.ownerPhone) identified.push('Teléfono: ' + data.ownerPhone); else missing.push('teléfono del tutor');
  data.ownerAddress = get('Dirección', 'Direccion');
  if (!data.ownerAddress) missing.push('dirección de recolección / entrega');
  data.petDate = parseDateTxt(get('Fecha de defunción', 'Fecha en que partió', 'Fecha'));
  if (!data.petDate) missing.push('fecha en que partió');
  data.farewellPhrase = get('Frase').slice(0, 60);
  data.additionalNote = get('Nota adicional').slice(0, 400);
  const payTxt = get('PAGO', 'Estado del pago');
  data.paymentStatus = ['No pagado', 'Pago liquidado', 'Pago del 50%', 'Otro'].find(s => normTxt(payTxt).startsWith(normTxt(s))) || '';
  data.paymentOther = parseMoneyTxt(get('Abonado'));
  if (data.paymentStatus) identified.push('Estado de pago: ' + data.paymentStatus);
  else warnings.push('El mensaje del cliente no trae estado de pago; quedó «No pagado». Puedes cambiarlo en el Paso 4.');
  return { data, identified, missing, warnings };
}
function applyClientMessage(parsed) {
  const d = parsed.data;
  if (d.orderNumber) orderNumber = d.orderNumber;
  // Reinicia complementos y personalización antes de cargar lo del mensaje.
  state.extraQuantities = {}; state.plus = state.huella = state.cert = false;
  state.plusQty = state.huellaQty = state.certQty = 0;
  state.frameIcons = []; state.frame = 'Plateado'; state.color = 'Plateado';
  state.frameIconColor = 'Negro'; state.vinylExtraColor = 'Plateado';
  state.discountAmount = d.discountAmount || 0; state.discountReason = d.discountReason || '';
  state.additionalNote = d.additionalNote || '';
  if (d.service) {
    state.service = d.service;
    document.querySelectorAll('[data-service]').forEach(b => b.classList.toggle('selected', b.dataset.service === d.service));
  }
  const category = d.animal ? d.animal.item.category
    : normTxt(d.speciesTxt).includes('perro') ? 'perro'
    : normTxt(d.speciesTxt).includes('gato') ? 'gato'
    : normTxt(d.speciesTxt).includes('ave') ? 'ave'
    : normTxt(d.speciesTxt).includes('pez') ? 'pez' : 'otro';
  state.species = category;
  $('species').value = category;
  renderAnimalChoices();
  if (d.animal) {
    const key = animalChoiceKey(d.animal.item);
    $('breed').value = key;
    updateAnimalSelection(key);
    if (d.animal.image) selectAnimalColor(d.animal.image.image, d.animal.image.color);
    else if (d.colorTxt) {
      state.petColor = 'Otro'; state.petColorOther = d.colorTxt; state.animalImage = '';
      $('petColor').value = 'Otro'; $('petColorOther').value = d.colorTxt; $('petColorOther').style.display = 'block';
    }
  } else if (d.speciesTxt) {
    $('breed').value = '__custom__';
    updateAnimalSelection('__custom__');
    state.otherSpecies = d.breedTxt && normTxt(d.breedTxt) !== 'no especificada' ? d.speciesTxt + ' ' + d.breedTxt : d.speciesTxt;
    state.breed = 'No especificada';
    $('customAnimalName').value = state.otherSpecies;
    if (d.colorTxt) {
      state.petColor = 'Otro'; state.petColorOther = d.colorTxt;
      $('petColor').value = 'Otro'; $('petColorOther').value = d.colorTxt; $('petColorOther').style.display = 'block';
    }
  }
  if (d.weight) { state.weight = d.weight; state.weightConfirmed = true; $('weightRange').value = d.weight; }
  state.urnId = d.service === 'comunitaria' ? null : (d.urn ? d.urn.id : null);
  Object.entries(d.extras).forEach(([id, qty]) => {
    state.extraQuantities[id] = qty;
    if (['plus', 'huella', 'cert'].includes(id)) { state[id + 'Qty'] = qty; state[id] = qty > 0; }
  });
  if (d.frame) state.frame = d.frame;
  if (d.color) state.color = d.color;
  if (d.vinylExtraColor) state.vinylExtraColor = d.vinylExtraColor;
  if (d.frameIconColor) state.frameIconColor = d.frameIconColor;
  state.frameIcons = d.frameIcons || [];
  $('petName').value = d.petName || '';
  $('petAge').value = d.age || '';
  $('petDate').value = d.petDate || '';
  $('ownerName').value = d.ownerName || '';
  $('ownerPhone').value = d.ownerPhone || '';
  $('ownerAddress').value = d.ownerAddress || '';
  $('farewellPhrase').value = d.farewellPhrase || '';
  const count = $('farewellPhraseCount');
  if (count) count.textContent = Array.from($('farewellPhrase').value).length + '/60 caracteres';
  state.paymentStatus = d.paymentStatus || 'No pagado';
  state.paymentOther = d.paymentStatus === 'Otro' && d.paymentOther ? String(d.paymentOther) : '';
  $('paymentStatus').value = state.paymentStatus;
  $('paymentOther').value = state.paymentOther;
  $('paymentOther').style.display = state.paymentStatus === 'Otro' ? 'block' : 'none';
  refreshExtraCards(); renderUrns(); applyServiceUI(); updatePetFlow();
  updatePersonalizationPreviews(); updateTotal(); updatePayNote();
  if (d.totalMsg !== null && d.totalMsg !== undefined && d.totalMsg !== total()) {
    parsed.warnings.push('El total del mensaje es ' + money(d.totalMsg) + ' MXN y el calculado con los precios actuales es ' + money(total()) + ' MXN. Revisa precios o complementos antes de entregar la nota.');
  }
  if (d.urn && d.weight && !d.urn.prices[d.weight]) parsed.missing.push('la urna ' + d.urn.name + ' no tiene precio en tamaño ' + SIZE_LABEL[d.weight]);
  return parsed;
}
let lastClientMessageText = '';
function closeClientMessageDialog() {
  const o = $('clientMessageDialog'); if (!o) return;
  o.classList.remove('open'); o.setAttribute('aria-hidden', 'true');
}
function openClientMessageDialog() {
  if (!workerMode) return;
  const o = $('clientMessageDialog');
  $('clientMessageResult').hidden = true;
  $('clientMessageResult').innerHTML = '';
  $('fixClientMessage').hidden = true;
  $('confirmClientMessage').textContent = 'Crear nota de remisión';
  lastClientMessageText = '';
  o.classList.add('open'); o.setAttribute('aria-hidden', 'false');
  setTimeout(() => $('clientMessageText').focus(), 60);
}
function confirmClientMessage() {
  if (!workerMode) return;
  const text = $('clientMessageText').value.trim();
  const result = $('clientMessageResult');
  if (!text) {
    result.hidden = false;
    result.innerHTML = '<div class="client-msg-missing">Pega primero el mensaje que el cliente envió por WhatsApp.</div>';
    return;
  }
  if (text === lastClientMessageText && requiredOk()) {
    closeClientMessageDialog();
    renderSummary(); goTo(5, { push: false });
    generateRemisionPreview();
    return;
  }
  const parsed = applyClientMessage(parseClientMessage(text));
  lastClientMessageText = text;
  renderSummary();
  if (!parsed.missing.length && requiredOk()) {
    closeClientMessageDialog();
    goTo(5, { push: false });
    generateRemisionPreview();
    return;
  }
  const list = items => '<ul>' + items.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  result.hidden = false;
  result.innerHTML =
    (parsed.identified.length ? '<div class="client-msg-ok"><h4>Se identificó y ya quedó cargado:</h4>' + list(parsed.identified) + '</div>' : '')
    + (parsed.missing.length ? '<div class="client-msg-missing" style="margin-top:10px"><h4>No se pudo identificar:</h4>' + list(parsed.missing) + '<p style="margin:6px 0 0">Lo demás ya quedó cargado; corrige solo esto en los pasos normales y luego abre la vista previa de la nota.</p></div>' : '')
    + (parsed.warnings.length ? '<div class="client-msg-missing" style="margin-top:10px"><h4>Revisa:</h4>' + list(parsed.warnings) + '</div>' : '');
  $('fixClientMessage').hidden = false;
  $('confirmClientMessage').textContent = requiredOk() ? 'Ver nota de remisión' : 'Crear nota de remisión';
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function fixClientMessage() {
  closeClientMessageDialog();
  renderSummary();
  const needsStep2 = !state.species || !state.weight || !state.petColor || (!isCom() && !state.urnId);
  goTo(needsStep2 ? 2 : 4);
}

/* ---------- Resumen ---------- */
function line(a, b) { return `<div class="summary-line"><span>${a}</span><b>${esc(b)}</b></div>`; }
function renderSummary() {
  const urn = getUrn(state.urnId), plus = getExtra('plus'), vinyl = getExtra('vinilo-personalizado');
  const W = workerMode;
  // Resumen plano (imagen 1): valores a la derecha, sin inputs visibles.
  // En trabajador, tocar un valor abre su editor.
  const flat = (field, label, display, editValue, kind='text', options=null) => W
    ? `<div class="summary-line"><span>${label}</span><button type="button" class="summary-flat-value" data-edit-field="${field}" data-edit-label="${esc(label)}" data-edit-kind="${kind}" data-edit-value="${esc(editValue ?? '')}" ${options?`data-edit-options="${esc(JSON.stringify(options))}"`:''} aria-label="Editar ${esc(label)}">${esc(display || '—')}</button></div>`
    : line(label, display || '—');
  const colorSelect = (field, label, selected) => flat(field, label, selected, selected, 'select', ['Plateado','Blanco','Negro','Dorado'].map(c=>[c,c]));
  const editLine = (field, label, type='text') => flat(field, label, val(field), $(field)?.value||'', type);
  const stateLine = (field, label, value, type='text') => flat(field, label, value, value||'', type);
  const sizeLine = flat('weight','Tamaño / peso', SIZE_LABEL[state.weight]||'—', state.weight, 'select', Object.keys(SIZE_LABEL).map(k=>[k,SIZE_LABEL[k]]));
  const urnLine = isCom() ? '' : flat('urnId','Urna', urn ? urn.name + (urn.prices[state.weight] ? ' · ' + money(urn.prices[state.weight]) + ' MXN' : '') : '—', state.urnId||'', 'select', getUrns().filter(u=>u.prices[state.weight]).map(u=>[u.id,u.name]));
  const qtyLine = (id, label, price) => W
    ? flat('qty:'+id, label, extraQty(id)>0 ? extraQty(id)+'x (+'+money(extraQty(id)*price)+' MXN)' : '0', String(extraQty(id)), 'number')
    : (extraQty(id) > 0 ? line(label, extraQty(id) + 'x (+' + money(extraQty(id) * price) + ' MXN)') : '');
  const plusLines = (state.plus || W) && !isCom() ? qtyLine('plus', 'Paquete Plus', plus?.price || 500) + (extraQty('plus') ? line('Cuadro con fotografía y marco', 'Incluido') + colorSelect('frame','Color del marco',state.frame) + line('Iconos elegidos para el marco',state.frameIcons.map(id => FRAME_ICON_OPTIONS.find(x=>x.id===id)?.label || id).join(', ') || 'Sin iconos') + line('Color de los iconos',state.frameIcons.length ? state.frameIconColor : '—') + colorSelect('color','Vinilo premium de la urna',state.color) : '') : '';
  const vinylLines = !isCom() ? qtyLine('vinilo-personalizado', 'Personalización de vinil', vinyl?.price || 100) + (extraQty('vinilo-personalizado') > 0 ? colorSelect('vinylExtraColor','Color del vinilo de la urna',state.vinylExtraColor) : '') : '';
  const otherExtras = isCom() ? '' : INV.extras().filter(x => !['plus','vinilo-personalizado'].includes(x.id)).map(x => qtyLine(x.id, x.name, x.price)).join('');
  const discountLines = workerMode ? flat('discountAmount','Descuento', appliedDiscount()>0 ? '-'+money(appliedDiscount())+(state.discountReason.trim()?' · '+state.discountReason.trim():'') : 'Sin descuento', String(Number(state.discountAmount)||0), 'number') + flat('discountReason','Motivo del descuento', state.discountReason||'—', state.discountReason||'') : '';
  const additionalNoteLine = flat('additionalNote','Nota adicional (opcional)', state.additionalNote||'—', state.additionalNote||'', 'textarea');
  const hero = `<div class="v23-hero">${state.animalImage ? `<img src="${esc(state.animalImage)}" alt="${esc(val('petName'))}">` : ''}<h4>Revisa <em>con calma</em></h4><p class="v23-cap">${esc(val('petName'))} · ${esc(speciesLabel())}${state.breed && state.breed !== 'No especificada' ? ' · ' + esc(state.breed) : ''}</p>${W ? '<p class="v23-edit-hint">Modo trabajador: toca cualquier dato para editarlo.</p>' : ''}</div>`;
  $('summaryBox').innerHTML = `<div class="summary-box v23-sum">${hero}${line('Servicio', isCom() ? 'Cremación sin recuperación de cenizas' : isEut() ? 'Eutanasia asistida' : 'Cremación Individual')}${editLine('petName','Compañero')}${stateLine('breedText','Especie / raza', speciesLabel() + (state.breed ? ' / ' + state.breed : ''))}${stateLine('colorText','Color', petColorLabel())}${sizeLine}${urnLine}${plusLines}${vinylLines}${otherExtras}${editLine('petAge','Edad')}${editLine('petDate','Fecha en que partió','date')}${additionalNoteLine}${discountLines}${editLine('ownerName','Tutor')}${editLine('ownerPhone','Teléfono','tel')}${editLine('ownerAddress','Dirección')}${workerMode ? line('Pago', paymentLabel()) + line('Saldo pendiente', money(paymentInfo().balance) + ' MXN') : ''}<div class="summary-total"><span>Total</span><span>${money(total())} MXN</span></div></div>`;
  $('summaryBox').querySelectorAll('[data-edit-field]').forEach(btn => btn.addEventListener('click', () => openSummaryEditor(btn)));
  $('sendWa').href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage('cliente'));
}
function applySummaryField(field, value) {
  const control = { value };
  if (field === 'additionalNote') {
    state.additionalNote = value.slice(0,400);
  } else if (field === 'discountAmount') {
    state.discountAmount = Math.max(0, Math.min(subtotal(), Number(value) || 0));
  } else if (field === 'discountReason') {
    state.discountReason = value.slice(0,120);
  } else if (['petName','petAge','petDate','ownerName','ownerPhone','ownerAddress'].includes(field)) {
    const original = $(field);
    if (original) original.value = field === 'ownerPhone' ? value.replace(/[^0-9+()\s-]/g,'').slice(0,20) : value.slice(0,field==='ownerAddress'?240:80);
    if (field === 'petName') $('introName').value = original ? original.value : value;
  } else if (field === 'breedText') {
    const parts = value.split('/').map(x => x.trim()).filter(Boolean);
    if (parts.length > 1) state.breed = parts.slice(1).join(' / ');
    else if (parts.length === 1 && state.breed) state.breed = parts[0];
  } else if (field === 'colorText') {
    state.petColorOther = value.slice(0,60);
  } else if (field === 'weight') {
    state.weight = value; $('weightRange').value = value;
    const u = getUrn(state.urnId); if (u && !u.prices[state.weight]) state.urnId = null;
    renderUrns(); renderSummary(); return;
  } else if (field === 'urnId') {
    state.urnId = value; renderUrns();
  } else if (field.startsWith('qty:')) {
    setExtraQty(field.slice(4), Math.max(0, Math.floor(Number(value) || 0)));
    renderSummary(); return;
  } else {
    state[field] = value;
    updatePersonalizationPreviews();
  }
  updateTotal();
  renderSummary();
  refreshRemisionPreview();
}
function openSummaryEditor(btn) {
  const field = btn.dataset.editField, label = btn.dataset.editLabel, kind = btn.dataset.editKind || 'text';
  document.getElementById('summaryEditor')?.remove();
  const wrap = document.createElement('div');
  wrap.id = 'summaryEditor'; wrap.className = 'summary-editor-backdrop';
  let controlHtml;
  if (kind === 'select') {
    let opts = []; try { opts = JSON.parse(btn.dataset.editOptions || '[]'); } catch(e) {}
    controlHtml = `<select id="summaryEditorControl">${opts.map(([v,t])=>`<option value="${esc(v)}" ${v===btn.dataset.editValue?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
  } else if (kind === 'textarea') {
    controlHtml = `<textarea id="summaryEditorControl" maxlength="400" rows="4">${esc(btn.dataset.editValue||'')}</textarea>`;
  } else {
    controlHtml = `<input id="summaryEditorControl" type="${kind}" value="${esc(btn.dataset.editValue||'')}" ${kind==='number'?'min="0" step="1"':''} ${kind==='tel'?'inputmode="tel"':''}>`;
  }
  wrap.innerHTML = `<div class="summary-editor-card" role="dialog" aria-modal="true" aria-label="Editar ${esc(label)}"><h4>${esc(label)}</h4>${controlHtml}<div class="summary-editor-actions"><button type="button" class="btn btn-outline" id="summaryEditorCancel">Cancelar</button><button type="button" class="btn btn-primary" id="summaryEditorSave">Guardar</button></div></div>`;
  document.body.appendChild(wrap);
  const control = wrap.querySelector('#summaryEditorControl');
  control.focus(); if (control.select) control.select();
  const close = () => wrap.remove();
  wrap.querySelector('#summaryEditorCancel').addEventListener('click', close);
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  wrap.querySelector('#summaryEditorSave').addEventListener('click', () => { const v = control.value; close(); applySummaryField(field, v); });
  control.addEventListener('keydown', e => { if (e.key === 'Enter' && kind !== 'textarea') { e.preventDefault(); wrap.querySelector('#summaryEditorSave').click(); } if (e.key === 'Escape') close(); });
}
function requiredOk() {
  const ids = ['petName', 'petAge', 'petDate', 'ownerName', 'ownerPhone', 'ownerAddress'];
  return hasValidSelection() && state.species && state.weight && state.petColor && (state.animalImage || state.petColorOther.trim()) && ids.every(id => val(id) !== '—') && (state.animalKey || (state.breed === 'No especificada' && state.otherSpecies.trim()));
}

/* ---------- Modo Trabajador ---------- */
function activateWorker() {
  workerMode = true;
  document.body.classList.add('worker-mode');
  $('workerButton').textContent = 'Modo trabajador NEXTLI';
  $('workerPaymentWrap').style.display = 'block';
  workerUnlockArmed = false; logoTaps = 0; clearTimeout(workerUnlockTimer);
  updatePayNote();
}
$('nextliTrigger').onclick = () => {
  if (workerMode) return;
  logoTaps++;
  if (logoTaps === 1) { clearTimeout(workerUnlockTimer); workerUnlockTimer = setTimeout(() => { logoTaps = 0; workerUnlockArmed = false; }, WORKER_UNLOCK_WINDOW); }
  if (logoTaps === 2) { workerUnlockArmed = true; clearTimeout(workerUnlockTimer); workerUnlockTimer = setTimeout(() => { logoTaps = 0; workerUnlockArmed = false; }, WORKER_UNLOCK_WINDOW); }
};
$('workerButton').onclick = () => {
  if (workerMode) return;
  if (workerUnlockArmed) activateWorker(); else logoTaps = 0;
};
$('workerButton').addEventListener('dblclick', e => e.preventDefault());

/* ---------- Eventos del flujo ---------- */
document.querySelectorAll('[data-service]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-service]').forEach(x => x.classList.remove('selected'));
  b.classList.add('selected'); state.service = b.dataset.service;
  if (isCom()) { state.plus = state.huella = state.cert = false; state.plusQty = state.huellaQty = state.certQty = 0; state.extraQuantities = {}; refreshExtraCards(); }
  applyServiceUI(); renderUrns(); goTo(2);
});
document.querySelectorAll('[data-wa-text]').forEach(b => b.onclick = () => window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(b.dataset.waText), '_blank'));
document.querySelectorAll('[data-service-action]').forEach(a=>{
 const buildServiceMessage=()=>{
  const kind=a.dataset.serviceAction;
  const lines=kind==='comunitaria'?['Hola NEXTLI, quisiera información y cotización para Cremación Sin recuperación de cenizas.']:kind==='eutanasia'?['Hola NEXTLI, quisiera solicitar información sobre Eutanasia Asistida.']:['Hola NEXTLI, necesito orientación y más información sobre sus servicios.'];
  lines.push('Nombre: '+val('petName'),'Especie: '+speciesLabel());
  if(state.breed&&state.breed!=='No especificada')lines.push('Raza: '+state.breed);else if(state.otherSpecies)lines.push('Animal: '+state.otherSpecies);
  return 'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(lines.join('\\n'));
 };
 a.href=buildServiceMessage();
 a.addEventListener('click',()=>{a.href=buildServiceMessage()});
});

$('species').onchange = e => {
  state.species = e.target.value;
  state.breed = ''; state.otherSpecies = ''; state.animalKey = ''; state.animalImage = ''; state.petColor = ''; state.petColorOther = '';
  state.weight = ''; state.weightConfirmed = false; state.urnId = null;
  $('breed').value = ''; $('weightRange').value = ''; $('petColor').value = '';
  $('petColorOther').value = ''; $('petColorOther').style.display = 'none';
  renderAnimalChoices(); updatePetFlow(); autoWeight();
};
$('breed').onchange = e => updateAnimalSelection(e.target.value);
$('customAnimalName').oninput = e => {
  state.otherSpecies = e.target.value.trim(); state.breed = state.otherSpecies ? 'No especificada' : '';
  state.petColor = ''; state.petColorOther = ''; state.animalImage = '';
  $('petColor').value = ''; $('petColorOther').value = ''; $('petColorOther').style.display = 'none';
  autoWeight(); refreshRemisionPreview();
};
$('petColor').onchange = e => {
  state.petColor = e.target.value;
  const chosen = selectedAnimalImages().find(x => x.color === e.target.value);
  state.animalImage = chosen ? chosen.image : '';
  state.petColorOther = '';
  $('petColorOther').value = '';
  $('petColorOther').style.display = e.target.value === 'Otro' ? 'block' : 'none';
  $('petColorChoices').querySelectorAll('.animal-color-option').forEach(b => b.classList.toggle('selected', !!chosen && b.dataset.animalImage === chosen.image));
  if(e.target.value === 'Otro') $('petColorOther').focus();
  updatePetFlow();
  refreshRemisionPreview();
};
$('petColorOther').oninput = e => { state.petColorOther = e.target.value; updatePetFlow(); refreshRemisionPreview(); };
$('petColorChoices').addEventListener('click', e => {
  const b = e.target.closest('[data-animal-image]'); if (b) selectAnimalColor(b.dataset.animalImage,b.dataset.animalColor);
});
const farePhraseCountInit = $('farewellPhraseCount'); if (farePhraseCountInit) farePhraseCountInit.textContent = Array.from($('farewellPhrase').value).length + '/60 caracteres';
$('farewellPhrase').addEventListener('input', e => {
  const chars = Array.from(e.target.value).slice(0,60);
  if(e.target.value !== chars.join('')) e.target.value = chars.join('');
  $('farewellPhraseCount').textContent = chars.length + '/60 caracteres';
  refreshRemisionPreview();
});
$('weightRange').onchange = e => {
  state.weight = e.target.value; state.weightConfirmed = false; updatePetFlow();
  const u = getUrn(state.urnId);
  if (!u || !u.prices[state.weight]) state.urnId = null;
  renderUrns(); applyServiceUI();
};
$('manualWeightBtn').onclick = () => { $('weightRange').focus(); };
$('confirmWeightBtn').onclick = () => { if (!state.weight || !hasPetColor()) return; state.weightConfirmed = true; updatePetFlow(); applyServiceUI(); };
$('next2').onclick = () => { if (!hasValidSelection()) { alert('Selecciona el color de tu compañero y confirma su peso para continuar.'); return; } goTo(isCom() ? 4 : 3); };
renderFrameIconPicker();
document.querySelectorAll('[data-frame-color]').forEach(x => x.onclick = () => {
  state.frame = x.dataset.frameColor;
  if (state.frameIconColor === state.frame) state.frameIconColor = ({Plateado:'Negro',Blanco:'Negro',Negro:'Blanco',Dorado:'Negro'})[state.frame];
  updatePersonalizationPreviews();
});
$('frameIconPicker')?.addEventListener('click', e => {
  const button = e.target.closest('[data-frame-icon]'); if (!button) return;
  const id = button.dataset.frameIcon, index = state.frameIcons.indexOf(id);
  if (index >= 0) state.frameIcons.splice(index,1);
  else if (state.frameIcons.length >= 3) { if (window.NEXTLI_TOAST) window.NEXTLI_TOAST('Puedes elegir máximo tres iconos.'); else alert('Puedes elegir máximo tres iconos.'); return; }
  else state.frameIcons.push(id);
  updatePersonalizationPreviews();
});
$('frameIconColorRow')?.addEventListener('click', e => {
  const button = e.target.closest('[data-frame-icon-color]'); if (!button || button.disabled) return;
  state.frameIconColor = button.dataset.frameIconColor;
  updatePersonalizationPreviews();
});
document.querySelectorAll('[data-color]').forEach(x => x.onclick = () => { document.querySelectorAll('[data-color]').forEach(y => { y.classList.remove('selected'); y.setAttribute('aria-pressed','false'); }); x.classList.add('selected'); x.setAttribute('aria-pressed','true'); state.color = x.dataset.color; updatePersonalizationPreviews(); });
$('next3').onclick = () => { if (state.plus && state.frameIcons.length < 1) { alert('Selecciona al menos un icono y hasta un máximo de tres para el marco.'); $('frameIconPicker')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; } goTo(4); };
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => {
  // Botón «Volver a la bienvenida» del paso 1: usa el mismo historial
  // que los demás botones Atrás y que el botón atrás del teléfono.
  // Sin historial propio (p. ej. recarga o modo trabajador), vuelve
  // directo a la bienvenida sin salir de la página.
  if (b.dataset.back === 'welcome') {
    if (navDepth > 0) { history.back(); return; }
    try { history.replaceState({ nextliStep: 'welcome' }, ''); } catch (e) { /* sin historial */ }
    showWelcome();
    return;
  }
  const raw = b.dataset.back;
  const to = isNaN(+raw) ? raw : +raw;
  const target = to === 3 && isCom() ? 2 : to;
  // El botón Atrás de la página usa el mismo historial que el botón
  // atrás del teléfono, para que ambos vuelvan al paso anterior.
  // Sin historial propio (p. ej. recarga a mitad del flujo), vuelve
  // directo al paso anterior sin salir de la página.
  if (navDepth > 0) { history.back(); return; }
  goTo(target, { push: false });
});
$('paymentStatus').onchange = e => { $('paymentOther').style.display = e.target.value === 'Otro' ? 'block' : 'none'; state.paymentStatus = e.target.value; updatePayNote(); };
$('paymentOther').oninput = e => { state.paymentOther = e.target.value; updatePayNote(); };

$('next4').onclick = () => {
  if (!requiredOk()) { alert('Para continuar, elige una urna y completa los datos marcados con *. Gracias por tu paciencia.'); return; }
  renderSummary(); goTo(5);
};
$('useMyLocationBtn').onclick = () => {
  const status = $('geoStatus');
  if (!navigator.geolocation) { status.textContent = 'No disponible. Escribe la dirección manualmente.'; status.style.display = 'block'; return; }
  status.textContent = 'Obteniendo ubicación…'; status.style.display = 'block';
  navigator.geolocation.getCurrentPosition(async p => {
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${p.coords.latitude}&lon=${p.coords.longitude}`, { headers: { 'Accept-Language': 'es' } });
      const d = await r.json(); $('ownerAddress').value = d.display_name || ''; status.textContent = 'Dirección obtenida; puedes editarla.';
    } catch { status.textContent = 'No pudimos traducir la ubicación. Escríbela manualmente.'; }
  }, () => status.textContent = 'Permiso de ubicación no disponible. Escribe la dirección manualmente.', { enableHighAccuracy: true, timeout: 10000 });
};

/* ---------- Envío directo a WhatsApp NEXTLI (Modo Trabajador) ----------
   Usa el número de contacto configurado en NEXTLI_CONFIG / Supabase.
   El mensaje incluye los datos completos de la orden y el estado del pago. */
$('sendGroupWa').onclick = () => {
  if (!workerMode) return;
  if (!requiredOk()) { alert('Completa primero todos los datos obligatorios para enviar la orden a NEXTLI.'); return; }
  const phone = normalizePhone(WA_NUMBER);
  if (!/^\d{11,15}$/.test(phone)) { alert('El número de WhatsApp de NEXTLI no está configurado correctamente.'); return; }
  const url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(buildMessage('grupo'));
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (!opened) window.location.href = url;
};

$('sendClientWa').onclick = () => {
  if (!workerMode) return;
  if (!requiredOk()) { alert('Completa primero todos los datos obligatorios.'); return; }
  const phone = normalizePhone(val('ownerPhone'));
  if (phone.length < 10) { alert('Revisa el teléfono del cliente: parece incompleto.'); return; }
  if (!confirm('Vas a enviar el resumen a ' + val('ownerName') + ' al número +' + phone + '. ¿Es el teléfono del cliente?')) return;
  window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(buildMessage('recibo')), '_blank');
  generateCertificate();
};
$('downloadCertificate').onclick = generateCertificate;
$('downloadRemision').onclick = downloadRemisionPdf;

/* ---------- Certificado de cremación (canvas → PDF) ---------- */
let certCanvas = null;
function breedForCert() {
  if (!state.breed || state.breed === 'No especificada') return '—';
  return /^mestizo/i.test(state.breed) ? 'Mestizo' : state.breed;
}
function certData() {
  return {
    name: val('petName') === '—' ? '' : val('petName'),
    kind: state.species, otherSpecies: state.otherSpecies,
    breed: breedForCert(), color: petColorLabel(), imageUrl: state.animalImage || '', age: val('petAge'), otherSpecies: state.otherSpecies,
    cremation: isCom() ? 'Comunitaria' : 'Individual',
    owner: val('ownerName'), date: $('petDate').value, farewellPhrase: val('farewellPhrase') === '—' ? '' : val('farewellPhrase'),
    doctor: CFG.DOCTOR ? { name: CFG.DOCTOR.name, title: CFG.DOCTOR.title } : undefined
  };
}
function closeCertificatePreview() {
  const o = $('certificatePreview'); o.classList.remove('open'); o.setAttribute('aria-hidden', 'true');
  $('certificatePreviewMount').innerHTML = ''; certCanvas = null;
}
async function generateCertificate() {
  if (!workerMode) { alert('El certificado lo genera el equipo NEXTLI.'); return; }
  if (!requiredOk()) { alert('Completa primero todos los datos obligatorios.'); return; }
  const mount = $('certificatePreviewMount'), overlay = $('certificatePreview'), ok = $('downloadCertPrint'), okDigital = $('downloadCertDigital');
  mount.innerHTML = '<div class="cert-loading" style="padding:50px 10px;text-align:center;font:500 14px Poppins,sans-serif">Preparando el certificado…</div>';
  overlay.classList.add('open'); overlay.setAttribute('aria-hidden', 'false'); ok.disabled = true; okDigital.disabled = true;
  try {
    certCanvas = await CERT.render(certData(), { width: 2400, fondo: 'digital' });
    mount.innerHTML = '';
    if (window.NEXTLI_CERT_ART_STATUS === 'respaldo') {
      const warning = document.createElement('div');
      warning.className = 'cert-art-warning';
      warning.style.cssText = 'margin:12px;padding:12px 14px;border:1px solid #d6a64a;border-radius:10px;background:#fff8e8;color:#76521b;font:500 13px Poppins,sans-serif';
      warning.textContent = 'No se pudo generar la ilustración realista con IA. Se muestra la ilustración de respaldo. ' + (window.NEXTLI_CERT_ART_ERROR || 'Revisa la configuración de AI Gateway en Vercel.');
      mount.appendChild(warning);
    }
    const wrap = document.createElement('div'); wrap.className = 'cert-canvas-wrap'; wrap.appendChild(certCanvas); mount.appendChild(wrap);
  } catch (e) {
    console.error(e); mount.textContent = 'No se pudo preparar el certificado. Inténtalo de nuevo.';
  } finally { ok.disabled = false; okDigital.disabled = false; }
}
function safe(s) { return String(s).replace(/[\/:*?"<>|]+/g, '-').replace(/\s+/g, '-').replace(/^-|-$/g, '') || 'Cremacion-Nextli'; }
let remisionCanvas = null;
function remisionRows() {
  const rows = [];
  if (isCom()) rows.push({label:'Cremación comunitaria',qty:1,unit:money(calcBase())+' MXN',amount:money(calcBase())+' MXN'});
  else rows.push({label:'Urna seleccionada: '+(getUrn(state.urnId)?.name||'—'),qty:1,unit:money(calcBase())+' MXN',amount:money(calcBase())+' MXN'});
  if (state.plus) {
    const plus=getExtra('plus');
    rows.push({label:'Paquete Plus — cuadro con fotografía y marco incluido',qty:extraQty('plus'),unit:money(plus?.price||0)+' MXN',amount:money((plus?.price||0)*extraQty('plus'))+' MXN'});
    rows.push({label:'Color del marco',detail:state.frame});
    rows.push({label:'Iconos del marco',detail:state.frameIcons.map(id=>FRAME_ICON_OPTIONS.find(x=>x.id===id)?.label||id).join(', ')||'Sin iconos',iconIds:[...state.frameIcons]});
    if(state.frameIcons.length) rows.push({label:'Color de los iconos',detail:state.frameIconColor});
    rows.push({label:'Color del vinilo premium de la misma urna',detail:state.color});
    rows.push({label:'Grabado en la urna',detail:'Nombre y fecha en que partió'});
  }
  if(extraQty('vinilo-personalizado')>0) {
    const vinyl=getExtra('vinilo-personalizado');
    rows.push({label:'Personalización de vinil en la misma urna',qty:extraQty('vinilo-personalizado'),unit:money(vinyl?.price||100)+' MXN',amount:money((vinyl?.price||100)*extraQty('vinilo-personalizado'))+' MXN'});
    rows.push({label:'Color del vinilo',detail:state.vinylExtraColor});
    rows.push({label:'Grabado en la urna',detail:'Nombre y fecha en que partió'});
  }
  INV.extras().filter(x=>!['plus','vinilo-personalizado'].includes(x.id)&&extraQty(x.id)>0).forEach(x=>rows.push({label:x.name,qty:extraQty(x.id),unit:money(x.price)+' MXN',amount:money(extraQty(x.id)*x.price)+' MXN'}));
  if (state.additionalNote.trim()) rows.push({label:'Nota adicional del pedido',detail:state.additionalNote.trim()});
  if (appliedDiscount()>0) rows.push({label:'Descuento aplicado',detail:state.discountReason.trim() || 'Descuento autorizado por NEXTLI',unit:'-'+money(appliedDiscount())+' MXN',amount:'-'+money(appliedDiscount())+' MXN'});
  return rows;
}
function roundedBox(ctx,x,y,w,h,r,fill,stroke) {
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
}
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,maxLines=3) {
  const words=String(text||'—').split(/\s+/);let line='',count=0;
  for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);y+=lineHeight;line=word;count++;if(count>=maxLines)break;}else line=test;}
  if(line&&count<maxLines)ctx.fillText(line,x,y);
  return y+lineHeight;
}
async function loadRemisionImage(src) {
  if (!src) return null;
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
    if (img.complete && img.naturalWidth) resolve(img);
  });
}
async function loadRemisionLogo() {
  return loadRemisionImage('/images/nextli-logo.png');
}
async function loadRemisionFrameIcon(id) {
  const fragment = FRAME_ICON_SVGS[id];
  if (!fragment) return null;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="#17263a">' + fragment + '</svg>';
  return loadRemisionImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
}
async function buildRemisionCanvas() {
  const W=1240, M=72, canvas=document.createElement('canvas');
  const rows=remisionRows(), extraHeight=Math.max(0,rows.length-8)*42 + (state.additionalNote.trim() ? Math.max(0,Math.ceil(state.additionalNote.length/90)-2)*20 : 0);
  canvas.width=W;canvas.height=1760+extraHeight;
  const ctx=canvas.getContext('2d'), ink='#17263a', muted='#687386', gold='#b8944d', paper='#fbf8f0', sage='#e7eee7', line='#d8d6cc';
  ctx.fillStyle=paper;ctx.fillRect(0,0,W,canvas.height);
  // Encabezado con el recurso de marca real del proyecto.
  const [logo, petThumb, frameIconImages] = await Promise.all([
    loadRemisionLogo(),
    loadRemisionImage(state.animalImage),
    Promise.all((state.plus ? state.frameIcons : []).map(loadRemisionFrameIcon))
  ]);
  if(logo){const scale=Math.min(142/logo.width,128/logo.height);ctx.drawImage(logo,M,32,logo.width*scale,logo.height*scale);}
  ctx.fillStyle=ink;ctx.font='bold 44px Georgia';ctx.fillText('NEXTLI',M+155,86);
  ctx.font='17px Arial';ctx.fillStyle=muted;ctx.fillText('SERVICIOS FUNERARIOS · ACOMPAÑAMIENTO CON AMOR',M+157,118);
  ctx.textAlign='right';ctx.font='bold 35px Arial';ctx.fillStyle=ink;ctx.fillText('NOTA DE REMISIÓN',W-M,76);
  ctx.font='17px Arial';ctx.fillStyle=muted;ctx.fillText('Fecha: '+nowStamp(),W-M,108);
  ctx.font='bold 19px Arial';ctx.fillStyle=ink;ctx.fillText('Pedido: '+getOrderNumber(),W-M,136);ctx.textAlign='left';
  ctx.fillStyle=gold;ctx.fillRect(M,153,W-2*M,4);
  ctx.fillStyle=sage;roundedBox(ctx,M,171,W-2*M,42,10,sage,null);
  ctx.font='15px Arial';ctx.fillStyle=ink;ctx.fillText('NEXTLI · Cremación de mascotas con acompañamiento y respeto',M+18,198);
  ctx.textAlign='right';ctx.fillText('WhatsApp: '+WA_NUMBER.replace(/^52/,'+52 '),W-M-18,198);ctx.textAlign='left';
  // Tarjetas de datos: tutor y compañero.
  const cardY=236, cardW=(W-2*M-22)/2, cardH=348;
  const card=(x,title,items,thumb=null)=>{roundedBox(ctx,x,cardY,cardW,cardH,12,'#fffdf8',line);roundedBox(ctx,x,cardY,cardW,43,12,ink,null);ctx.fillStyle='#fff';ctx.font='bold 19px Arial';ctx.textAlign='center';ctx.fillText(title,x+cardW/2,cardY+28);ctx.textAlign='left';let yy=cardY+73;items.forEach(([k,v])=>{ctx.font='bold 14px Arial';ctx.fillStyle=muted;ctx.fillText(k,x+18,yy);ctx.font='16px Arial';ctx.fillStyle=ink;yy=wrapCanvasText(ctx,v,x+18,yy+22,thumb?cardW-142:cardW-36,19,2)+3;});if(thumb){roundedBox(ctx,x+cardW-112,cardY+58,94,94,10,'#fff',line);const tx=x+cardW-106,ty=cardY+64,tw=82,th=82,tr=7;ctx.save();ctx.beginPath();ctx.moveTo(tx+tr,ty);ctx.arcTo(tx+tw,ty,tx+tw,ty+th,tr);ctx.arcTo(tx+tw,ty+th,tx,ty+th,tr);ctx.arcTo(tx,ty+th,tx,ty,tr);ctx.arcTo(tx,ty,tx+tw,ty,tr);ctx.closePath();ctx.clip();ctx.drawImage(thumb,tx,ty,tw,th);ctx.restore();}};
  card(M,'DATOS DEL TUTOR',[['Nombre completo',val('ownerName')],['Teléfono / WhatsApp',val('ownerPhone')],['Dirección',val('ownerAddress')]]);
  card(M+cardW+22,'DATOS DEL COMPAÑERO',[['Nombre de la mascota',val('petName')],['Especie / raza',speciesLabel()+(state.breed?' / '+state.breed:'')],['Color',petColorLabel()],['Edad',CERT.formatAge(val('petAge'))],['Fecha de defunción',fmtDate()],['Servicio / tamaño', (isCom()?'Cremación comunitaria':'Cremación individual')+' · '+(SIZE_LABEL[state.weight]||'—')]],petThumb);
  // Tabla de conceptos y personalización.
  let y=616;ctx.font='bold 21px Arial';ctx.fillStyle=ink;ctx.fillText('CONCEPTOS Y PERSONALIZACIÓN',M,y);
  y+=20;const tableX=M,tableW=W-2*M,headerH=42;roundedBox(ctx,tableX,y,tableW,headerH,8,ink,null);
  const col=[tableX,tableX+70,tableX+760,tableX+960,tableX+tableW];
  ctx.fillStyle='#fff';ctx.font='bold 15px Arial';ctx.fillText('Cant.',col[0]+12,y+27);ctx.fillText('Descripción del servicio / personalización',col[1]+12,y+27);ctx.textAlign='right';ctx.fillText('Precio unit.',col[3]-12,y+27);ctx.fillText('Importe',col[4]-12,y+27);ctx.textAlign='left';y+=headerH;
  rows.forEach((row,i)=>{
    const isDetail=!!row.detail, hasIcons=Array.isArray(row.iconIds)&&row.iconIds.length>0, isLongNote=row.label==='Nota adicional del pedido', h=hasIcons?56:isLongNote?Math.max(52,Math.ceil(String(row.detail||'').length/90)*20+18):isDetail?34:48;
    ctx.fillStyle=i%2?'#f4f2eb':'#fffdf8';ctx.fillRect(tableX,y,tableW,h);ctx.strokeStyle=line;ctx.lineWidth=1;
    for(let ci=0;ci<4;ci++)ctx.strokeRect(col[ci],y,col[ci+1]-col[ci],h);
    ctx.fillStyle=isDetail?muted:ink;ctx.font=isDetail?'14px Arial':'bold 15px Arial';
    if(!isDetail)ctx.fillText(String(row.qty||1),col[0]+28,y+30);
    if(hasIcons){
      ctx.font='bold 14px Arial';ctx.fillText('Iconos del marco',col[1]+12,y+33);
      let ix=col[1]+300;
      row.iconIds.forEach((id,index)=>{const iconImg=frameIconImages[index];if(iconImg){ctx.drawImage(iconImg,ix,y+8,38,38);ix+=46;}});
    } else {
      wrapCanvasText(ctx,isDetail?row.label+': '+row.detail:row.label,col[1]+12,y+(isDetail?22:29),col[2]-col[1]-24,isDetail?17:18,isLongNote?Math.max(2,Math.ceil(String(row.detail||'').length/90)):2);
    }
    if(row.unit){ctx.textAlign='right';ctx.font='14px Arial';ctx.fillStyle=ink;ctx.fillText(row.unit,col[3]-12,y+29);ctx.textAlign='left';}
    if(row.amount){ctx.textAlign='right';ctx.font='bold 14px Arial';ctx.fillStyle=ink;ctx.fillText(row.amount,col[4]-12,y+29);ctx.textAlign='left';}
    y+=h;
  });
  // Frase y bloque de cobro.
  y+=24;const boxY=y, leftW=tableW*.48, rightX=tableX+leftW+20, rightW=tableW-leftW-20;
  roundedBox(ctx,tableX,boxY,leftW,210,10,'#fffdf8',line);ctx.fillStyle=ink;ctx.font='bold 17px Arial';ctx.fillText('FRASE DE DESPEDIDA / OBSERVACIONES',tableX+16,boxY+29);
  ctx.font='italic 18px Georgia';ctx.fillStyle=muted;wrapCanvasText(ctx,val('farewellPhrase'),tableX+16,boxY+64,leftW-32,27,3);
  const pay=paymentInfo();roundedBox(ctx,rightX,boxY,rightW,210,10,'#fffdf8',line);
  ctx.fillStyle=sage;ctx.fillRect(rightX,boxY,rightW,42);ctx.fillStyle=ink;ctx.font='bold 17px Arial';ctx.fillText('RESUMEN DE PAGO',rightX+16,boxY+27);
  const payLines=[['Subtotal',money(subtotal())+' MXN'],...(appliedDiscount()>0?[['Descuento','-'+money(appliedDiscount())+' MXN']]:[]),['Total',money(total())+' MXN'],['Anticipo',money(pay.paid)+' MXN'],['Estado',pay.label],['Saldo pendiente',money(pay.balance)+' MXN']];
  let py=boxY+68;payLines.forEach(([k,v])=>{ctx.font='15px Arial';ctx.fillStyle=muted;ctx.fillText(k,rightX+16,py);ctx.textAlign='right';ctx.font='bold 15px Arial';ctx.fillStyle=ink;ctx.fillText(v,rightX+rightW-16,py);ctx.textAlign='left';py+=26;});
  // Total destacado, firmas y pie.
  y=boxY+236;roundedBox(ctx,tableX,y,tableW,62,10,sage,null);ctx.font='bold 25px Arial';ctx.fillStyle=ink;ctx.fillText('TOTAL A PAGAR',tableX+20,y+40);ctx.textAlign='right';ctx.fillText(money(total())+' MXN',tableX+tableW-20,y+40);ctx.textAlign='left';
  y+=102;ctx.strokeStyle='#6d7480';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(tableX+18,y);ctx.lineTo(tableX+tableW*.43,y);ctx.moveTo(tableX+tableW*.57,y);ctx.lineTo(tableX+tableW-18,y);ctx.stroke();
  ctx.font='14px Arial';ctx.fillStyle=muted;ctx.fillText('Firma de conformidad del tutor',tableX+18,y+24);ctx.fillText('Recibido / entregado por NEXTLI',tableX+tableW*.57,y+24);
  ctx.font='italic 18px Georgia';ctx.textAlign='center';ctx.fillStyle=muted;ctx.fillText('Gracias por permitirnos honrar la vida de tu compañero. Estamos contigo.',W/2,canvas.height-42);ctx.textAlign='left';
  return canvas;
}
async function refreshRemisionPreview(){
  const overlay=$('remisionPreview'),mount=$('remisionPreviewMount');
  if(!overlay||!overlay.classList.contains('open')||!mount)return;
  try{
    remisionCanvas=await buildRemisionCanvas();
    const wrap=document.createElement('div');wrap.className='remision-canvas-wrap';wrap.appendChild(remisionCanvas);
    mount.replaceChildren(wrap);
  }catch(e){console.error(e);}
}
function closeRemisionPreview(){const o=$('remisionPreview');if(!o)return;o.classList.remove('open');o.setAttribute('aria-hidden','true');$('remisionPreviewMount').innerHTML='';remisionCanvas=null;}
async function generateRemisionPreview(){
  if(!workerMode){alert('La nota de remisión la genera el equipo NEXTLI.');return;}
  if(!requiredOk()){alert('Completa primero todos los datos obligatorios.');return;}
  const overlay=$('remisionPreview'),mount=$('remisionPreviewMount');mount.innerHTML='<div class="cert-loading" style="padding:30px;text-align:center">Preparando la nota de remisión…</div>';overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');
  try{remisionCanvas=await buildRemisionCanvas();mount.innerHTML='';const wrap=document.createElement('div');wrap.className='remision-canvas-wrap';wrap.appendChild(remisionCanvas);mount.appendChild(wrap);}
  catch(e){console.error(e);mount.textContent='No se pudo preparar la nota. Inténtalo de nuevo.';}
}
async function createRemisionFile(){
  // Siempre reconstruye desde el estado compartido más reciente para que preview y PDF coincidan.
  remisionCanvas=await buildRemisionCanvas();
  const blob=await CERT.toPdfBlob(remisionCanvas,'Nota de remision NEXTLI',{pageWidth:595.28,pageHeight:595.28*remisionCanvas.height/remisionCanvas.width});
  if(!(blob instanceof Blob)||blob.type!=='application/pdf'||blob.size<1000)throw new Error('El PDF generado no es válido.');
  return new File([blob],'Nota-Remision-'+getOrderNumber()+'-'+safe(val('petName'))+'-'+safe(val('ownerName'))+'.pdf',{type:'application/pdf'});
}
async function downloadRemisionPdf(){
  if(!workerMode)return;const btn=$('downloadRemisionPdfPreview');if(btn)btn.disabled=true;
  try{const file=await createRemisionFile(),url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  catch(e){console.error(e);alert('No se pudo generar un PDF válido. Vuelve a abrir la vista previa e inténtalo otra vez.');}
  finally{if(btn)btn.disabled=false;}
}
async function sendRemisionToClient(){
  if(!workerMode)return;
  const btn=$('sendRemisionToClient');btn.disabled=true;
  try{
    const file=await createRemisionFile();
    if(navigator.share && navigator.canShare && navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:'Nota de remisión NEXTLI',text:'Nota de remisión de '+val('petName')+' · Pedido '+getOrderNumber()});
      return;
    }
    const url=URL.createObjectURL(file),a=document.createElement('a');
    a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    alert('Tu navegador no permite compartir el PDF directamente. El archivo se descargó; abre el menú Compartir del teléfono, selecciona WhatsApp y elige al cliente.');
  }catch(e){if(e&&e.name!=='AbortError'){console.error(e);alert('No se pudo compartir la nota PDF. Intenta descargarla y compartirla desde tu teléfono.');}}
  finally{btn.disabled=false;}
}
$('downloadRemision').onclick=generateRemisionPreview;
$('createClientRemision').onclick=openClientMessageDialog;
$('closeClientMessage').onclick=closeClientMessageDialog;
$('cancelClientMessage').onclick=closeClientMessageDialog;
$('confirmClientMessage').onclick=confirmClientMessage;
$('fixClientMessage').onclick=fixClientMessage;

async function downloadCertificatePdf(fondo) {
  if (!workerMode) { alert('El certificado lo genera el equipo NEXTLI.'); return; }
  if (!certCanvas) return;
  const btns = [$('downloadCertPrint'), $('downloadCertDigital')];
  btns.forEach(b => { b.disabled = true; });
  try {
    // La vista previa ya es la versión digital (crema); para imprimir se
    // vuelve a generar el mismo certificado con fondo blanco puro.
    const canvas = fondo === 'imprimir'
      ? await CERT.render(certData(), { width: 2400, fondo: 'imprimir' })
      : certCanvas;
    const blob = await CERT.toPdfBlob(canvas, 'Certificado de cremacion');
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `Certificado-${safe(val('petName'))}-${safe(val('ownerName'))}-${fondo === 'imprimir' ? 'imprimir' : 'digital'}.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
    closeCertificatePreview();
  } catch (e) { console.error(e); alert('No se pudo generar el PDF. Inténtalo de nuevo.'); }
  finally { btns.forEach(b => { b.disabled = false; }); }
}
$('downloadCertPrint').onclick = () => downloadCertificatePdf('imprimir');
$('downloadCertDigital').onclick = () => downloadCertificatePdf('digital');
$('closeRemisionPreview').onclick = closeRemisionPreview;
$('cancelRemisionPreview').onclick = closeRemisionPreview;
$('downloadRemisionPdfPreview').onclick = downloadRemisionPdf;
$('sendRemisionToClient').onclick = sendRemisionToClient;
$('closeCertificatePreview').onclick = closeCertificatePreview;
$('cancelCertificatePreview').onclick = closeCertificatePreview;

/* ---------- Cambios de inventario en vivo ---------- */
INV.onChange(() => {
  urnsDirty = true; extrasDirty = true;
  const u = getUrn(state.urnId);
  if (u && (u.soldOut || (state.weight && !u.prices[state.weight]))) state.urnId = null;
  renderUrns(); renderExtras(); updatePriceLabels(); applyServiceUI(); updateTotal();
  if ($('summaryBox').innerHTML && document.querySelector('.step-panel[data-step="5"]').classList.contains('active')) renderSummary();
});

/* ---------- Inicio ---------- */
$('urnStickyNext')?.addEventListener('click',()=>$('next2')?.click());
renderUrns(); renderExtras(); updatePriceLabels(); syncUrnControls(); updateTotal(); updatePetFlow();


/* ---------- Bienvenida y aplicación instalable NEXTLI ---------- */
(function initWelcomeAndInstall() {
  var welcome = $('welcomeScreen');
  var continueBtn = $('continueToConfigurator');
  var installBtn = $('installAppBtn');
  var deferredInstallPrompt = null;
  var params = new URLSearchParams(window.location.search);
  var workerLaunch = params.get('modo') === 'trabajador';

  // Entrada inicial del historial: la bienvenida (o el paso 1 si se abre
  // directo en modo trabajador). Así, el botón atrás del teléfono desde
  // el paso 1 vuelve a la bienvenida en vez de salir de la página.
  try { history.replaceState({ nextliStep: workerLaunch ? 'apertura' : 'welcome' }, ''); } catch (e) { /* sin historial */ }

  function enterApp(asWorker) {
    document.body.classList.add('app-ready');
    if (welcome) welcome.setAttribute('aria-hidden', 'true');
    goTo('apertura', { push: false }); if (!asWorker) pushStep('apertura');
    if (asWorker && !workerMode) activateWorker();
    if (asWorker) {
      // Mantener la URL de inicio de la app instalada en modo trabajador.
      document.documentElement.dataset.nextliLaunch = 'worker';
    }
  }

  if (continueBtn) continueBtn.addEventListener('click', function() { enterApp(false); });
  if (workerLaunch) {
    enterApp(true);
    // La URL de arranque instalada siempre abre directamente el configurador.
    if (welcome) welcome.hidden = true;
  } else {
    document.body.classList.remove('app-ready');
  }

  function showInstallButton() {
    if (!installBtn) return;
    installBtn.hidden = false;
    installBtn.textContent = 'Instalar app';
  }
  if (installBtn) {
    installBtn.hidden = false;
    installBtn.addEventListener('click', async function() {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        try {
          var choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') {
            installBtn.textContent = 'Instalación solicitada';
          }
        } catch (e) { /* el navegador puede cerrar el diálogo */ }
        deferredInstallPrompt = null;
        return;
      }
      var ua = navigator.userAgent || '';
      var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (isIOS) {
        alert('Para instalar NEXTLI en iPhone o iPad:\n1. Abre esta página en Safari.\n2. Pulsa Compartir.\n3. Elige “Añadir a pantalla de inicio”.\n4. Confirma con “Añadir”.\n\nLa app instalada abrirá directamente el configurador en modo trabajador.');
      } else if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
        alert('NEXTLI ya está abierta como aplicación instalada.');
      } else {
        alert('Si tu navegador no muestra la opción de instalación, abre el menú del navegador y selecciona “Instalar aplicación” o “Añadir a pantalla de inicio”.');
      }
    });
  }

  window.addEventListener('beforeinstallprompt', function(event) {
    event.preventDefault();
    deferredInstallPrompt = event;
    showInstallButton();
  });
  window.addEventListener('appinstalled', function() {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.textContent = 'App instalada';
  });

  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', function() {
      navigator.serviceWorker.register('/sw.js').catch(function(err) {
        console.warn('NEXTLI: no se pudo registrar el modo sin conexión.', err);
      });
    });
  }
})();

/* Botón redondo pitbull · menú trabajador */
(function initWorkerFab(){
  var fab=$('workerFab'),menu=$('workerMenu'); if(!fab||!menu) return;
  function setOpen(open){menu.hidden=!open;fab.setAttribute('aria-expanded',String(open));}
  fab.addEventListener('click',function(e){e.stopPropagation();setOpen(menu.hidden);});
  menu.addEventListener('click',function(e){if(e.target.closest('button')) setOpen(false);});
  document.addEventListener('click',function(e){if(!menu.hidden&&!e.target.closest('#workerBar')) setOpen(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') setOpen(false);});
})();

/* ---------- v23: apertura nombre+especie, raza vacía sin animal hasta elegir ---------- */
function syncBreedIntro() {
  const sel = $('breedIntro'); if (!sel) return;
  sel.innerHTML = '<option value="">Elige la raza</option>' + [...$('breed').options].filter(o => o.value).map(o =>
    `<option value="${esc(o.value)}">${esc(o.value === '__custom__' ? 'Otro / mestizo / no aparece' : o.textContent)}</option>`).join('');
  sel.value = '';
  $('razaAnimal').innerHTML = '<p class="v23-cap">Elige su raza para verlo aquí</p>';
  $('razaColors').innerHTML = ''; $('razaColorsWrap').style.display = 'none';
  $('customIntroField').style.display = 'none'; $('customColorField').style.display = 'none';
  $('customIntro').value = ''; $('customColorIntro').value = ''; $('razaErr').textContent = '';
}
function syncRazaPanel() {
  const v = $('breedIntro').value, name = val('petName') === '—' ? 'tu compañero' : val('petName');
  $('razaSub').textContent = `Elige la raza de ${name} y su color principal. Esto nos ayudará a representarlo con mayor cariño en su homenaje.`;
  $('customIntroField').style.display = v === '__custom__' ? '' : 'none';
  $('customColorField').style.display = v === '__custom__' ? '' : 'none';
  if (!v) { $('razaAnimal').innerHTML = '<p class="v23-cap">Elige su raza para verlo aquí</p>'; $('razaColorsWrap').style.display = 'none'; return; }
  if (v === '__custom__') { $('razaAnimal').innerHTML = '<p class="v23-cap">Cuéntanos qué animal era y su color.</p>'; $('razaColorsWrap').style.display = 'none'; return; }
  const colors = selectedAnimalImages();
  const first = colors[0];
  const shown = state.animalImage || (first && first.image);
  $('razaAnimal').innerHTML = (shown ? `<img src="${esc(shown)}" alt="${esc(state.breed || name)}">` : '') +
    `<p class="v23-cap">${esc(name)}${state.breed ? ' · ' + esc(state.breed) : ''}${state.petColor ? ' · ' + esc(animalColorLabel(state.petColor)) : ''}</p>`;
  $('razaColors').innerHTML = colors.map(x =>
    `<button type="button" class="v23-color ${state.animalImage === x.image ? 'sel' : ''}" data-raza-image="${esc(x.image)}" data-raza-color="${esc(x.color)}" aria-pressed="${state.animalImage === x.image}"><img src="${esc(x.image)}" alt="" loading="lazy"><br>${esc(animalColorLabel(x.color))}</button>`).join('');
  $('razaColorsWrap').style.display = colors.length ? '' : 'none';
}
document.querySelectorAll('[data-intro-species]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-intro-species]').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', String(x === b)); });
  if (state.species !== b.dataset.introSpecies) {
    state.species = b.dataset.introSpecies; $('species').value = state.species;
    state.breed = ''; state.otherSpecies = ''; state.animalKey = ''; state.animalImage = ''; state.petColor = ''; state.petColorOther = '';
    state.weight = ''; state.weightConfirmed = false; state.urnId = null;
    $('breed').value = ''; $('weightRange').value = ''; $('petColor').value = '';
    renderAnimalChoices(); updatePetFlow(); autoWeight(); syncBreedIntro();
  }
  $('introErr').textContent = '';
});
$('nextApertura').onclick = () => {
  const name = $('introName').value.trim();
  if (!name) { $('introErr').textContent = 'Escribe su nombre para continuar.'; $('introName').focus(); return; }
  if (!state.species) { $('introErr').textContent = 'Elige su especie.'; return; }
  $('petName').value = name;
  if (!$('breedIntro').options.length || $('breedIntro').options.length < 2) syncBreedIntro();
  syncRazaPanel(); goTo('raza');
};
$('breedIntro').onchange = e => {
  $('breed').value = e.target.value;
  updateAnimalSelection(e.target.value);
  $('razaErr').textContent = ''; syncRazaPanel(); updatePetFlow();
};
$('customIntro').oninput = e => {
  $('customAnimalName').value = e.target.value;
  state.otherSpecies = e.target.value.trim(); state.breed = state.otherSpecies ? 'No especificada' : '';
  autoWeight(); updatePetFlow();
};
$('customColorIntro').oninput = e => {
  state.petColor = 'Otro'; state.petColorOther = e.target.value.trim(); state.animalImage = '';
  $('petColor').value = 'Otro'; $('petColorOther').value = state.petColorOther;
  updatePetFlow();
};
$('razaColors').addEventListener('click', e => {
  const b = e.target.closest('[data-raza-image]'); if (!b) return;
  selectAnimalColor(b.dataset.razaImage, b.dataset.razaColor); syncRazaPanel();
});
$('nextRaza').onclick = () => {
  const v = $('breedIntro').value;
  if (!v) { $('razaErr').textContent = 'Elige la raza para continuar.'; return; }
  if (v === '__custom__' && !$('customIntro').value.trim()) { $('razaErr').textContent = 'Escribe qué raza o animal era.'; return; }
  if (!hasPetColor()) { $('razaErr').textContent = v === '__custom__' ? 'Escribe su color para continuar.' : 'Elige su color para continuar.'; return; }
  $('step2Note').textContent = `Ya tenemos a ${val('petName')} (${speciesLabel()}${state.breed && state.breed !== 'No especificada' ? ' · ' + state.breed : ''}). Solo confirma su tamaño para sugerirte la urna adecuada.`;
  goTo(1);
};

// HabitatKey multicapa
const HABNX={perro:'recortes/habitat-perro.png',gato:'recortes/habitat-gato.png',acuatico:'recortes/habitat-acuatico.png',reptil:'recortes/habitat-reptil.png',campo:'recortes/habitat-campo.png',aves:'recortes/habitat-aves.png',madriguera:'recortes/habitat-madriguera.png',tortuga:'recortes/habitat-tortuga.png',estanque:'recortes/habitat-estanque.png'};
const MAPNX={perro:'recortes/mapa-perro.png',gato:'recortes/mapa-gato.png',acuatico:'recortes/mapa-acuatico.png',reptil:'recortes/mapa-reptil.png',campo:'recortes/mapa-campo.png',aves:'recortes/mapa-aves.png',madriguera:'recortes/mapa-madriguera.png',tortuga:'recortes/mapa-tortuga.png',estanque:'recortes/mapa-estanque.png'};
const HABLABEL={perro:'· Jardín',gato:'· Ventana',acuatico:'· Acuático',reptil:'· Selva',campo:'· Campo',aves:'· Rama',madriguera:'· Madriguera',tortuga:'· Estanque',estanque:'· Lago'};
const EUTNX={perro:'10-eutanasia-perro.png',gato:'11-eutanasia-gato.png',acuatico:'12-eutanasia-acuatico.png',reptil:'13-eutanasia-reptil.png',campo:'14-eutanasia-conejo.png',aves:'15-eutanasia-ave.png',madriguera:'16-eutanasia-erizo.png',tortuga:'17-eutanasia-tortuga.png',estanque:'18-eutanasia-pato.png'};
function habitatKey(t){
 t=(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/pato|ganso|cisne/.test(t))return'estanque';
 if(/rana|anfibio|crustaceo/.test(t))return'acuatico';
 if(/tortuga/.test(t))return'tortuga';
 if(/gallina|gallo|cerdo|vietnamita|cabra|borrego|oveja|caballo|poni/.test(t))return'campo';
 if(/betta|pez|guppy|ajolote|acuatico|goldfish|angel|ciclido/.test(t))return'acuatico';
 if(/iguana|gecko|camaleon|serpiente|piton|boa|dragon barbado|lagarto/.test(t))return'reptil';
 if(/periquito|perico|agapornis|cacatua|canario|guacamaya|loro|ninfa|ave|aves|paloma/.test(t))return'aves';
 if(/conejo|cuyo|cobaya/.test(t))return'campo';
 if(/hamster|rata|raton|jerbo|chinchilla|huron|erizo|ardilla|tarantula/.test(t))return'madriguera';
 if(/gato|siames|persa|angora|bengal|maine|esfinge|sphynx|britanico|ragdoll/.test(t))return'gato';
 return'perro'
}
function getSceneAssetsByAnimal(){const k=habitatKey([state.species,state.breed,state.otherSpecies,state.animalKey].join(' '));
 return{key:k,habitat:'/images/habitat/'+HABNX[k],mapa:'/images/habitat/'+MAPNX[k],label:HABLABEL[k],eutanasia:'/images/habitat/'+EUTNX[k],pet:state.animalImage||''}}
function refreshSvc(){const a=getSceneAssetsByAnimal();document.querySelectorAll('.svc-card:not([data-svc="ubicacion"])').forEach(c=>{c.dataset.habitatKey=a.key;
 const animal=(state.animalKey||'').split('|')[0]||'';
 c.dataset.sceneAnimal=animal.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');});document.querySelectorAll('[data-habitat]').forEach(i=>{if(i.getAttribute('src')!==a.habitat)i.src=a.habitat});
 document.querySelectorAll('[data-map-frame]').forEach(i=>{if(i.getAttribute('src')!==a.mapa)i.src=a.mapa});
 document.querySelectorAll('[data-habitat-label]').forEach(i=>{if(i.textContent!==a.label)i.textContent=a.label});
 document.querySelectorAll('[data-eutanasia]').forEach(i=>{i.src=a.eutanasia;i.hidden=false});document.querySelectorAll('[data-pet]').forEach(i=>{if(a.pet){if(i.getAttribute('src')!==a.pet)i.src=a.pet;i.hidden=false;i.style.removeProperty('visibility')}else{i.removeAttribute('src');i.hidden=true;i.style.visibility='hidden'}})}
(function(){
 const track=document.getElementById('svcTrack'), box=document.getElementById('svcIcons');
 if(!track||!box)return;
 const cards=[...track.querySelectorAll('.svc-card')];
 const labels=[['🐾','Individual'],['🕊','Sin recuperación'],['🌿','Eutanasia'],['📍','Ubicación'],['?','Información']];
 let active=-1, frame=0;
 function update(){
  frame=0;
  const center=track.getBoundingClientRect().left+track.clientWidth/2;
  let best=0,dist=Infinity;
  cards.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-center);if(d<dist){dist=d;best=i}});
  if(track.scrollWidth>track.clientWidth+2 && track.scrollLeft>=track.scrollWidth-track.clientWidth-3)best=cards.length-1;
  if(best===active)return;
  active=best;
  cards.forEach((c,i)=>{c.classList.toggle('is-active',i===best);c.inert=i!==best});
  [...box.children].forEach((t,i)=>{t.classList.toggle('on',i===best);t.setAttribute('aria-current',i===best?'true':'false')});
  const tab=box.children[best];if(tab){const r=tab.getBoundingClientRect(),br=box.getBoundingClientRect();if(r.left<br.left||r.right>br.right)box.scrollLeft+=r.left-br.left-(box.clientWidth-r.width)/2}
 }
 labels.forEach(([icon,name],i)=>{
  const t=document.createElement('button');t.type='button';t.className='svc-tab';t.setAttribute('aria-label',name);
  const ic=document.createElement('span');ic.textContent=icon;ic.setAttribute('aria-hidden','true');
  const label=document.createElement('span');label.textContent=name;t.append(ic,label);
  t.onclick=()=>{const c=cards[i],r=c.getBoundingClientRect(),tr=track.getBoundingClientRect();const left=i===cards.length-1?track.scrollWidth-track.clientWidth:track.scrollLeft+r.left+r.width/2-tr.left-track.clientWidth/2;track.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
  box.appendChild(t);
 });
 track.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(update)},{passive:true});
 window.addEventListener('resize',update);update();refreshSvc();
 setInterval(refreshSvc,1500);
})();
(function(){const m=document.getElementById('eutModal');if(!m)return;document.querySelectorAll('[data-eut-details]').forEach(b=>b.onclick=e=>{e.stopPropagation();m.hidden=false});m.querySelector('[data-close]').onclick=()=>m.hidden=true;m.addEventListener('click',e=>{if(e.target===m)m.hidden=true})})();
