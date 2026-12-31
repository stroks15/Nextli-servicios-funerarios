"""Ejecutar desde la raíz del repositorio, después de extraer este ZIP en una carpeta.
No hace commit, push ni despliegue. Requiere Python 3.
"""
from pathlib import Path
import shutil,re
src=Path(__file__).resolve().parent
root=Path.cwd(); app=root/'public/app.js'
if not app.is_file(): raise SystemExit('Ejecuta desde la raíz del repositorio NEXTLI.')
s=app.read_text(encoding='utf-8')
names=['perro','gato','acuatico','reptil','campo','aves','madriguera','tortuga','estanque']
for const in ['HABNX','EUTNX']:
 if not re.search(r'const '+const+r'=\{[^\n]*\};',s): raise SystemExit('No se encontró '+const+'; revisar versión antes de aplicar.')
for n in names:
 for kind in ['habitat','eutanasia']:
  if not (src/f'{kind}-{n}.webp').is_file(): raise SystemExit('Falta un recorte: '+n)
dest=root/'public/images/habitat/nextli-nuevos';dest.mkdir(parents=True,exist_ok=True)
for n in names:
 for kind in ['habitat','eutanasia']:shutil.copy2(src/f'{kind}-{n}.webp',dest)
for n in ['urna-casita.png','urna-perro.png']:shutil.copy2(src/n,dest)
for const,kind in [('HABNX','habitat'),('EUTNX','eutanasia')]:
 mapping=','.join(f"{n}:'nextli-nuevos/{kind}-{n}.webp'" for n in names)
 s=re.sub(r'const '+const+r'=\{[^\n]*\};',lambda m:'const '+const+'={'+mapping+'};',s,count=1)
app.write_text(s,encoding='utf-8')
p=root/'public/index.html';h=p.read_text(encoding='utf-8');h=h.replace('/images/urnas/urna-izquierda-clasica.png','/images/habitat/nextli-nuevos/urna-perro.png').replace('/images/urnas/urna-derecha-casita.png','/images/habitat/nextli-nuevos/urna-casita.png');p.write_text(h,encoding='utf-8')
p=root/'public/sw.js';w=p.read_text(encoding='utf-8');w=re.sub(r'nextli-configurator-v\d+-[\w-]+','nextli-configurator-v8-recortes',w);p.write_text(w,encoding='utf-8')
print('Recortes copiados y rutas actualizadas. Revisa visualmente y prueba antes de publicar. No se hizo push.')
