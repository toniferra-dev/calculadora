/**
 * Main App - Controlador principal de la aplicación
 */

// Instancias globales
const imageAnalyzer = new ImageAnalyzer();
const printCalculator = new PrintCalculator();

// Estado de la aplicación
let currentImageData = null;
let currentUnit = 'cm';

// Elementos del DOM
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const infoSection = document.getElementById('infoSection');
const settingsSection = document.getElementById('settingsSection');
const resultsSection = document.getElementById('resultsSection');
const previewImage = document.getElementById('previewImage');
const unitSelect = document.getElementById('unitSelect');
const newImageBtn = document.getElementById('newImageBtn');

// Event Listeners
document.addEventListener('DOMContentLoaded', initializeApp);

/**
 * Inicializa la aplicación
 */
function initializeApp() {
    // Click en área de carga
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // Selección de archivo
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and drop
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);

    // Cambio de unidad
    unitSelect.addEventListener('change', handleUnitChange);

    // Nueva imagen
    newImageBtn.addEventListener('click', resetApp);

    console.log('Aplicación inicializada');
}

/**
 * Maneja la selección de archivo
 */
async function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        await processImage(file);
    }
}

/**
 * Maneja el evento dragover
 */
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
}

/**
 * Maneja el evento dragleave
 */
function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
}

/**
 * Maneja el evento drop
 */
async function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');

    const file = e.dataTransfer.files[0];
    if (file) {
        await processImage(file);
    }
}

/**
 * Procesa la imagen cargada
 */
async function processImage(file) {
    try {
        // Validar que sea una imagen
        if (!imageAnalyzer.isValidImageFile(file)) {
            alert('Por favor, selecciona un archivo de imagen válido (JPG, PNG, TIFF, BMP, WebP)');
            return;
        }

        // Mostrar indicador de carga
        showLoading();

        // Analizar imagen
        currentImageData = await imageAnalyzer.analyzeImage(file);
        console.log('Imagen analizada:', currentImageData);

        // Mostrar información de la imagen
        displayImageInfo(currentImageData);

        // Calcular tamaños de impresión
        const printSizes = printCalculator.calculatePrintSizes(currentImageData);
        console.log('Tamaños calculados:', printSizes);

        // Mostrar resultados
        displayResults(printSizes);

        // Mostrar secciones
        infoSection.style.display = 'grid';
        settingsSection.style.display = 'block';
        resultsSection.style.display = 'block';

        // Ocultar área de carga
        uploadArea.style.display = 'none';

        hideLoading();
    } catch (error) {
        console.error('Error procesando imagen:', error);
        alert('Error al procesar la imagen: ' + error.message);
        hideLoading();
    }
}

/**
 * Muestra la información de la imagen
 */
function displayImageInfo(imageData) {
    // Vista previa
    previewImage.src = imageData.preview;

    // Dimensiones
    document.getElementById('dimensions').textContent =
        `${imageData.width} × ${imageData.height} px`;

    // Resolución
    document.getElementById('resolution').textContent = `${imageData.dpi} DPI`;

    // Tamaño de archivo
    document.getElementById('fileSize').textContent =
        imageAnalyzer.formatFileSize(imageData.fileSize);

    // Formato
    document.getElementById('format').textContent = imageData.format;
}

/**
 * Muestra los resultados de impresión
 */
function displayResults(printSizes) {
    // Limpiar resultados anteriores
    document.getElementById('excellent-results').innerHTML = '';
    document.getElementById('good-results').innerHTML = '';
    document.getElementById('acceptable-results').innerHTML = '';
    document.getElementById('standard-results').innerHTML = '';

    // Mostrar tamaños por calidad
    displayQualitySizes('excellent-results', printSizes.excellent);
    displayQualitySizes('good-results', printSizes.good);
    displayQualitySizes('acceptable-results', printSizes.acceptable);

    // Mostrar formatos estándar
    displayStandardFormats(printSizes.standardFormats);
}

/**
 * Muestra tamaños para un nivel de calidad
 */
function displayQualitySizes(containerId, sizes) {
    const container = document.getElementById(containerId);

    sizes.forEach(size => {
        const card = createSizeCard(size);
        container.appendChild(card);
    });
}

/**
 * Crea una tarjeta de tamaño
 */
function createSizeCard(size) {
    const card = document.createElement('div');
    card.className = `size-card ${size.qualityClass}`;

    const dimensions = currentUnit === 'cm'
        ? `${size.widthCm} × ${size.heightCm} cm`
        : `${size.widthInches} × ${size.heightInches}"`;

    card.innerHTML = `
        <div class="size-dimensions">${dimensions}</div>
        <div class="size-dpi">${size.dpi} DPI</div>
    `;

    return card;
}

/**
 * Muestra formatos estándar
 */
function displayStandardFormats(formats) {
    const container = document.getElementById('standard-results');

    // Mostrar solo los primeros 12 formatos para no saturar
    formats.slice(0, 12).forEach(format => {
        const card = createFormatCard(format);
        container.appendChild(card);
    });
}

/**
 * Crea una tarjeta de formato estándar
 */
function createFormatCard(format) {
    const card = document.createElement('div');
    card.className = 'format-card';

    const dimensions = currentUnit === 'cm'
        ? `${format.widthCm} × ${format.heightCm} cm`
        : `${Math.round(format.widthCm / 2.54 * 10) / 10} × ${Math.round(format.heightCm / 2.54 * 10) / 10}"`;

    card.innerHTML = `
        <div class="format-name">${format.name}</div>
        <div class="format-size">${dimensions}</div>
        <span class="format-quality ${format.qualityClass}">${format.quality} (${format.dpi} DPI)</span>
    `;

    return card;
}

/**
 * Maneja el cambio de unidad
 */
function handleUnitChange(e) {
    currentUnit = e.target.value;

    if (currentImageData) {
        const printSizes = printCalculator.calculatePrintSizes(currentImageData);
        displayResults(printSizes);
    }
}

/**
 * Reinicia la aplicación para cargar una nueva imagen
 */
function resetApp() {
    // Limpiar datos
    currentImageData = null;
    fileInput.value = '';

    // Ocultar secciones
    infoSection.style.display = 'none';
    settingsSection.style.display = 'none';
    resultsSection.style.display = 'none';

    // Mostrar área de carga
    uploadArea.style.display = 'flex';

    // Limpiar vista previa
    previewImage.src = '';

    console.log('Aplicación reiniciada');
}

/**
 * Muestra indicador de carga
 */
function showLoading() {
    const uploadText = document.querySelector('.upload-text');
    if (uploadText) {
        uploadText.textContent = 'Analizando imagen...';
    }
}

/**
 * Oculta indicador de carga
 */
function hideLoading() {
    const uploadText = document.querySelector('.upload-text');
    if (uploadText) {
        uploadText.textContent = 'Arrastra tu imagen aquí o haz clic para seleccionar';
    }
}

/**
 * Manejo de errores globales
 */
window.addEventListener('error', (e) => {
    console.error('Error global:', e.error);
});

// Evitar que el navegador abra la imagen al soltarla fuera del área
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => e.preventDefault());
