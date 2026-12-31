from pathlib import Path
import re,sys
D='/images/habitat/nextli-nuevos/'
names='perro gato acuatico reptil campo aves madriguera tortuga estanque'.split()
need=[f'{k}-{n}.webp' for k in ('habitat','eutanasia') for n in names]+['urna-perro.png','urna-casita.png']
miss=[f for f in need if not Path('public'+D+f).is_file()]
if miss: sys.exit('Faltan archivos: '+', '.join(miss))
def sub(path,old,new):
    p=Path(path);s=p.read_text(encoding='utf-8')
    if new in s: return
    if s.count(old)!=1: sys.exit(f'{path}: no encontre exactamente una vez: {old}')
    p.write_text(s.replace(old,new),encoding='utf-8')
a='public/app.js'
# Ubicacion conserva su fondo anterior
sub(a,"forEach(i=>{if(i.getAttribute('src')!==a.habitat)i.src=a.habitat});",
 "forEach(i=>{const h=i.closest('[data-svc=\"ubicacion\"]')?a.habitat:'"+D+"habitat-'+a.key+'.webp';if(i.getAttribute('src')!==h)i.src=h});")
sub(a,"eutanasia:'/images/habitat/'+EUTNX[k]","eutanasia:'"+D+"eutanasia-'+k+'.webp'")
h='public/index.html'
sub(h,'/images/urnas/urna-izquierda-clasica.png',D+'urna-perro.png')
sub(h,'/images/urnas/urna-derecha-casita.png',D+'urna-casita.png')
if Path('public'+D+'golondrinas.png').is_file(): sub(h,'/images/habitat/21-golondrinas.png',D+'golondrinas.png')
w=Path('public/sw.js');w.write_text(re.sub(r'nextli-configurator-v\d+-[\w-]+','nextli-configurator-v7-recortes',w.read_text(encoding='utf-8')),encoding='utf-8')
