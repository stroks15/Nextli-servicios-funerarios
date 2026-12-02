# Ilustraciones de mascotas para certificados NEXTLI

Sube aquí las imágenes PNG que utilizará el certificado de cremación. El generador del certificado busca primero una imagen estática en esta carpeta; si no encuentra coincidencia, continúa con la generación por IA y, si esta falla, usa la ilustración vectorial de respaldo.

## Nombre de los archivos

Usa minúsculas, sin acentos y separa las palabras con guion bajo:

`especie__raza__color.png`

Ejemplos:
- `perro__pastor_aleman__negro.png`
- `perro__labrador__dorado.png`
- `gato__siames__gris.png`
- `gato__persa__blanco.png`

También puedes subir una imagen genérica por especie y color, que funcionará como alternativa para cualquier raza de esa especie:

- `perro__negro.png`
- `gato__gris.png`

Para especies distintas de perro o gato, el primer segmento debe coincidir con el nombre de especie capturado en el formulario, convertido a minúsculas y guiones bajos. Ejemplo: `conejo__blanco.png`.

## Recomendaciones de imagen

- Formato PNG con fondo transparente.
- Animal completo, centrado, sin texto, marcos, marcas de agua ni accesorios que no correspondan.
- Buena resolución (ideal: 1024 × 1024 px).
- Evita nombres duplicados; cada combinación de especie, raza y color debe tener un nombre único.

## Prioridad de selección

1. Coincidencia exacta: `especie__raza__color.png`.
2. Alternativa por especie y color: `especie__color.png`.
3. Si no existe ninguna de las anteriores, NEXTLI intenta generar la ilustración con IA y conserva su ilustración vectorial de respaldo.

Los archivos que agregues a esta carpeta estarán disponibles en producción después de que el cambio se integre y se despliegue en Vercel.
