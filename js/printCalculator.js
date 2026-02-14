/**
 * PrintCalculator - Calcula tamaños de impresión basados en dimensiones y DPI
 */
class PrintCalculator {
    constructor() {
        // Estándares de DPI para diferentes niveles de calidad
        this.qualityLevels = {
            excellent: { dpi: 300, label: 'Excelente', class: 'excellent' },
            good: { dpi: 200, label: 'Buena', class: 'good' },
            acceptable: { dpi: 150, label: 'Aceptable', class: 'acceptable' }
        };

        // Formatos de papel estándar (ancho x alto en cm)
        this.standardFormats = {
            '10x15': { width: 10, height: 15, name: '10×15 cm (4×6")' },
            '13x18': { width: 13, height: 18, name: '13×18 cm (5×7")' },
            '15x20': { width: 15, height: 20, name: '15×20 cm (6×8")' },
            '20x25': { width: 20, height: 25, name: '20×25 cm (8×10")' },
            '20x30': { width: 20, height: 30, name: '20×30 cm (8×12")' },
            'A6': { width: 10.5, height: 14.8, name: 'A6 (10.5×14.8 cm)' },
            'A5': { width: 14.8, height: 21, name: 'A5 (14.8×21 cm)' },
            'A4': { width: 21, height: 29.7, name: 'A4 (21×29.7 cm)' },
            'A3': { width: 29.7, height: 42, name: 'A3 (29.7×42 cm)' },
            'A2': { width: 42, height: 59.4, name: 'A2 (42×59.4 cm)' },
            'Letter': { width: 21.59, height: 27.94, name: 'Letter (8.5×11")' },
            'Legal': { width: 21.59, height: 35.56, name: 'Legal (8.5×14")' }
        };
    }

    /**
     * Calcula todos los tamaños de impresión posibles para una imagen
     * @param {Object} imageData - Datos de la imagen (width, height, dpi)
     * @returns {Object} - Resultados organizados por calidad
     */
    calculatePrintSizes(imageData) {
        const results = {
            excellent: [],
            good: [],
            acceptable: [],
            standardFormats: []
        };

        // Calcular tamaños para cada nivel de calidad
        Object.keys(this.qualityLevels).forEach(level => {
            const targetDPI = this.qualityLevels[level].dpi;
            const printSize = this.calculateSize(imageData.width, imageData.height, targetDPI);

            results[level].push({
                widthCm: printSize.widthCm,
                heightCm: printSize.heightCm,
                widthInches: printSize.widthInches,
                heightInches: printSize.heightInches,
                dpi: targetDPI,
                quality: this.qualityLevels[level].label,
                qualityClass: this.qualityLevels[level].class
            });
        });

        // Calcular compatibilidad con formatos estándar
        results.standardFormats = this.calculateStandardFormats(imageData);

        return results;
    }

    /**
     * Calcula el tamaño de impresión para un DPI específico
     * @param {number} widthPx - Ancho en píxeles
     * @param {number} heightPx - Alto en píxeles
     * @param {number} dpi - DPI objetivo
     * @returns {Object} - Dimensiones en cm y pulgadas
     */
    calculateSize(widthPx, heightPx, dpi) {
        // Tamaño en pulgadas = píxeles / DPI
        const widthInches = widthPx / dpi;
        const heightInches = heightPx / dpi;

        // Convertir a centímetros (1 pulgada = 2.54 cm)
        const widthCm = widthInches * 2.54;
        const heightCm = heightInches * 2.54;

        return {
            widthCm: Math.round(widthCm * 10) / 10,
            heightCm: Math.round(heightCm * 10) / 10,
            widthInches: Math.round(widthInches * 10) / 10,
            heightInches: Math.round(heightInches * 10) / 10
        };
    }

    /**
     * Calcula qué formatos estándar son compatibles con la imagen
     * @param {Object} imageData - Datos de la imagen
     * @returns {Array} - Formatos estándar con su calidad esperada
     */
    calculateStandardFormats(imageData) {
        const formats = [];

        Object.keys(this.standardFormats).forEach(key => {
            const format = this.standardFormats[key];

            // Considerar orientación de la imagen
            const imgAspectRatio = imageData.width / imageData.height;
            const formatAspectRatio = format.width / format.height;

            // Determinar si usar orientación vertical u horizontal
            let targetWidth, targetHeight;

            if (Math.abs(imgAspectRatio - formatAspectRatio) <
                Math.abs(imgAspectRatio - (1 / formatAspectRatio))) {
                // Usar orientación original del formato
                targetWidth = format.width;
                targetHeight = format.height;
            } else {
                // Usar orientación inversa
                targetWidth = format.height;
                targetHeight = format.width;
            }

            // Calcular DPI necesario para este formato
            const requiredDPIWidth = imageData.width / (targetWidth / 2.54);
            const requiredDPIHeight = imageData.height / (targetHeight / 2.54);
            const effectiveDPI = Math.min(requiredDPIWidth, requiredDPIHeight);

            // Determinar calidad
            const quality = this.getQualityLevel(effectiveDPI);

            formats.push({
                name: format.name,
                widthCm: targetWidth,
                heightCm: targetHeight,
                dpi: Math.round(effectiveDPI),
                quality: quality.label,
                qualityClass: quality.class,
                orientation: targetWidth < targetHeight ? 'vertical' : 'horizontal'
            });
        });

        // Ordenar por calidad (DPI descendente)
        formats.sort((a, b) => b.dpi - a.dpi);

        return formats;
    }

    /**
     * Determina el nivel de calidad basado en el DPI
     * @param {number} dpi - DPI a evaluar
     * @returns {Object} - Nivel de calidad
     */
    getQualityLevel(dpi) {
        if (dpi >= 300) {
            return { label: 'Excelente', class: 'excellent' };
        } else if (dpi >= 200) {
            return { label: 'Buena', class: 'good' };
        } else if (dpi >= 150) {
            return { label: 'Aceptable', class: 'acceptable' };
        } else {
            return { label: 'Pobre', class: 'poor' };
        }
    }

    /**
     * Formatea las dimensiones según la unidad seleccionada
     * @param {number} widthCm - Ancho en cm
     * @param {number} heightCm - Alto en cm
     * @param {number} widthInches - Ancho en pulgadas
     * @param {number} heightInches - Alto en pulgadas
     * @param {string} unit - Unidad ('cm' o 'inches')
     * @returns {string} - Dimensiones formateadas
     */
    formatDimensions(widthCm, heightCm, widthInches, heightInches, unit) {
        if (unit === 'cm') {
            return `${widthCm} × ${heightCm} cm`;
        } else {
            return `${widthInches} × ${heightInches}"`;
        }
    }

    /**
     * Genera recomendación de uso basada en el tamaño
     * @param {number} dpi - DPI del resultado
     * @returns {string} - Recomendación
     */
    getRecommendation(dpi) {
        if (dpi >= 300) {
            return 'Ideal para impresión profesional y fotografías de alta calidad';
        } else if (dpi >= 200) {
            return 'Muy buena calidad para álbumes fotográficos y marcos';
        } else if (dpi >= 150) {
            return 'Calidad suficiente para uso casual y documentos';
        } else {
            return 'No recomendado - la imagen puede verse pixelada';
        }
    }

    /**
     * Calcula el DPI actual de la imagen
     * @param {number} widthPx - Ancho en píxeles
     * @param {number} widthCm - Ancho en cm del formato deseado
     * @returns {number} - DPI resultante
     */
    calculateDPI(widthPx, widthCm) {
        const widthInches = widthCm / 2.54;
        return Math.round(widthPx / widthInches);
    }
}
