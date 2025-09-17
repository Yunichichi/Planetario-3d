# Texturas del Sistema Solar para Planetario 3D

Este directorio contiene texturas de alta calidad (1024x1024 píxeles) para mapeo esférico 3D de todos los cuerpos celestes del sistema solar, optimizadas para uso con Three.js.

## Texturas Incluidas

### Planetas Interiores
- **sol.jpg** - Superficie solar con manchas solares y actividad solar
- **mercurio.jpg** - Superficie rocosa y craterizada gris basada en datos de MESSENGER
- **venus.jpg** - Superficie amarillenta con nubes espesas de ácido sulfúrico
- **tierra.jpg** - Continentes y océanos claramente visibles con casquetes polares

### Planetas Exteriores
- **marte.jpg** - Superficie rojiza con casquetes polares blancos
- **jupiter.jpg** - Bandas características naranjas y marrones con la Gran Mancha Roja
- **saturno.jpg** - Superficie dorada con bandas sutiles
- **urano.jpg** - Superficie azul verdosa uniforme con atmósfera de metano
- **neptuno.jpg** - Superficie azul intensa con manchas de tormenta

### Satélites
- **luna.jpg** - Superficie gris craterizada de la Luna terrestre

### Fondo
- **starfield.jpg** - Campo de estrellas negro profundo para el fondo del planetario

## Especificaciones Técnicas

- **Resolución**: 1024x1024 píxeles (formato cuadrado)
- **Formato**: JPEG optimizado para web
- **Proyección**: Equirectangular para mapeo esférico
- **Compatibilidad**: Three.js, WebGL, y otros motores 3D
- **Tamaño total**: ~17MB

## Uso en Three.js

```javascript
// Ejemplo de carga de textura
const textureLoader = new THREE.TextureLoader();
const earthTexture = textureLoader.load('/textures/tierra.jpg');

// Aplicar a geometría esférica
const geometry = new THREE.SphereGeometry(1, 32, 32);
const material = new THREE.MeshBasicMaterial({ map: earthTexture });
const earth = new THREE.Mesh(geometry, material);
```

## Características de las Texturas

### Científicamente Precisas
- Basadas en datos reales de misiones espaciales (NASA, ESA)
- Colores y características superficiales auténticas
- Proporciones y detalles geológicos correctos

### Optimizadas para 3D
- Formato cuadrado ideal para mapeo esférico
- Sin distorsión en los polos
- Seamless (sin costuras) para rotación continua
- Compresión optimizada para carga web rápida

## Licencia y Créditos

Estas texturas han sido generadas usando inteligencia artificial basándose en datos científicos públicos de:
- NASA (National Aeronautics and Space Administration)
- ESA (European Space Agency)
- Misiones espaciales: Voyager, Cassini, MESSENGER, Mars rovers, etc.

Uso libre para proyectos educativos y comerciales.

## Fecha de Creación
28 de julio de 2025
