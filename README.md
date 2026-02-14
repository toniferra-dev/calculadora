# 📐 Calculadora de Tamaños de Impresión

Aplicación web que te ayuda a determinar el tamaño máximo de impresión de tus imágenes digitales sin perder calidad.

## ✨ Características

- **Análisis automático de imágenes**: Carga una imagen y obtén información detallada sobre sus dimensiones, resolución (DPI) y formato
- **Cálculo de tamaños óptimos**: Descubre qué tamaños de impresión son posibles con diferentes niveles de calidad
- **Formatos estándar**: Compara tu imagen con formatos de papel comunes (A4, A3, 10×15, etc.)
- **Sin instalación**: Todo funciona en tu navegador, sin necesidad de servidor
- **Privacidad total**: Las imágenes nunca salen de tu dispositivo
- **Responsive**: Funciona perfectamente en móviles, tablets y escritorio

## 🎯 Niveles de Calidad

La aplicación evalúa la calidad de impresión según estos estándares:

- **300 DPI (Excelente)**: Calidad profesional, ideal para fotografías y materiales impresos de alta calidad
- **200 DPI (Buena)**: Calidad muy buena, adecuada para la mayoría de impresiones fotográficas
- **150 DPI (Aceptable)**: Calidad suficiente para impresiones casuales y documentos

## 🚀 Cómo usar

### Opción 1: Abrir directamente en el navegador

1. Descarga o clona este repositorio
2. Abre el archivo `index.html` en tu navegador favorito
3. Arrastra una imagen o haz clic para seleccionarla
4. ¡Listo! Verás todos los tamaños de impresión recomendados

### Opción 2: Servidor local (recomendado)

Si prefieres usar un servidor local:

```bash
# Con Python 3
cd calculadora-impresion
python -m http.server 8000

# Con Node.js (npx)
npx serve

# Con PHP
php -S localhost:8000
```

Luego abre en tu navegador: `http://localhost:8000`

## 📁 Estructura del Proyecto

```
calculadora-impresion/
├── index.html              # Estructura principal de la app
├── css/
│   └── styles.css         # Estilos y diseño responsive
├── js/
│   ├── imageAnalyzer.js   # Análisis de imágenes y extracción de metadatos
│   ├── printCalculator.js # Cálculos de tamaños de impresión
│   └── main.js           # Controlador principal y eventos
├── assets/
│   └── icons/            # Iconos (vacío, se usan SVG inline)
└── README.md             # Este archivo
```

## 🔧 Tecnologías Utilizadas

- **HTML5**: Canvas API, FileReader API, Drag & Drop API
- **CSS3**: Grid, Flexbox, Gradientes, Responsive Design
- **JavaScript (ES6+)**: Clases, Async/Await, Promises
- **Sin dependencias externas**: Todo el código es nativo del navegador

## 📊 Formatos de Imagen Soportados

- JPEG / JPG
- PNG
- TIFF
- BMP
- WebP
- GIF

## 🎨 Formatos de Papel Incluidos

### Formatos Fotográficos
- 10×15 cm (4×6")
- 13×18 cm (5×7")
- 15×20 cm (6×8")
- 20×25 cm (8×10")
- 20×30 cm (8×12")

### Serie A (ISO 216)
- A6, A5, A4, A3, A2

### Norteamericanos
- Letter (8.5×11")
- Legal (8.5×14")

## 💡 Cómo Funciona

1. **Lectura de la imagen**: Se usa FileReader API para cargar la imagen en el navegador
2. **Extracción de metadatos**: Se intenta leer el DPI de los metadatos EXIF/JFIF (si no existe, se asume 72 DPI)
3. **Cálculo de tamaños**: Se aplica la fórmula `Tamaño (pulgadas) = Píxeles / DPI`
4. **Evaluación de calidad**: Se compara el DPI resultante con los estándares de calidad
5. **Presentación de resultados**: Se muestran los tamaños organizados por calidad

### Fórmula Matemática

```
Tamaño de impresión (pulgadas) = Dimensión en píxeles / DPI objetivo
Tamaño de impresión (cm) = (Dimensión en píxeles / DPI objetivo) × 2.54
```

**Ejemplo:**
- Imagen: 3000 × 2000 píxeles
- DPI objetivo: 300
- Resultado: 10 × 6.7 pulgadas (25.4 × 17 cm)

## 🌐 Despliegue en la Web

Puedes desplegar esta aplicación gratuitamente en:

### Netlify

1. Crea una cuenta en [Netlify](https://netlify.com)
2. Arrastra la carpeta del proyecto a Netlify Drop
3. ¡Listo! Tu app estará en línea

### Vercel

```bash
npm i -g vercel
cd calculadora-impresion
vercel
```

### GitHub Pages

1. Sube el proyecto a un repositorio de GitHub
2. Ve a Settings → Pages
3. Selecciona la rama main como fuente
4. Tu app estará disponible en `https://tuusuario.github.io/calculadora-impresion`

## 🔒 Privacidad y Seguridad

- **100% cliente**: Todo el procesamiento se realiza en tu navegador
- **Sin servidor**: No se envían imágenes a ningún servidor
- **Sin cookies**: No se almacenan datos personales
- **Sin tracking**: No hay seguimiento de usuarios
- **Código abierto**: Puedes revisar todo el código

## 🛠️ Mejoras Futuras

Ideas para expandir la aplicación:

- [ ] Soporte para archivos RAW (CR2, NEF, ARW)
- [ ] Exportar resultados a PDF
- [ ] Comparar múltiples imágenes
- [ ] Calculadora inversa (ingresa el tamaño deseado)
- [ ] Modo oscuro
- [ ] Historial de análisis
- [ ] PWA (Progressive Web App) para uso offline
- [ ] Soporte multiidioma

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo, modificarlo y distribuirlo libremente.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si encuentras un bug o tienes una sugerencia:

1. Abre un issue describiendo el problema o mejora
2. Haz un fork del proyecto
3. Crea una rama con tu feature (`git checkout -b feature/NuevaCaracteristica`)
4. Commit tus cambios (`git commit -m 'Añadir nueva característica'`)
5. Push a la rama (`git push origin feature/NuevaCaracteristica`)
6. Abre un Pull Request

## 📧 Contacto

Si tienes preguntas o sugerencias, no dudes en abrir un issue.

---

**Hecho con ❤️ para fotógrafos, diseñadores y cualquiera que quiera imprimir sus imágenes con la mejor calidad posible.**
