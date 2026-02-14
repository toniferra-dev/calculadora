/**
 * ImageAnalyzer - Analiza imágenes y extrae información relevante
 */
class ImageAnalyzer {
    constructor() {
        this.defaultDPI = 72; // DPI por defecto si no se encuentra en EXIF
    }

    /**
     * Analiza un archivo de imagen y extrae toda la información necesaria
     * @param {File} file - Archivo de imagen a analizar
     * @returns {Promise<Object>} - Objeto con toda la información de la imagen
     */
    async analyzeImage(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = async (e) => {
                try {
                    const img = new Image();

                    img.onload = async () => {
                        // Obtener dimensiones en píxeles
                        const width = img.naturalWidth;
                        const height = img.naturalHeight;

                        // Intentar extraer DPI de EXIF
                        const dpi = await this.extractDPI(e.target.result);

                        // Información del archivo
                        const imageData = {
                            width: width,
                            height: height,
                            dpi: dpi,
                            fileSize: file.size,
                            fileName: file.name,
                            fileType: file.type,
                            format: this.getFormatFromType(file.type),
                            aspectRatio: width / height,
                            preview: e.target.result
                        };

                        resolve(imageData);
                    };

                    img.onerror = () => {
                        reject(new Error('No se pudo cargar la imagen'));
                    };

                    img.src = e.target.result;
                } catch (error) {
                    reject(error);
                }
            };

            reader.onerror = () => {
                reject(new Error('Error al leer el archivo'));
            };

            reader.readAsDataURL(file);
        });
    }

    /**
     * Intenta extraer el DPI de los metadatos EXIF de la imagen
     * @param {string} dataUrl - Data URL de la imagen
     * @returns {Promise<number>} - DPI encontrado o valor por defecto
     */
    async extractDPI(dataUrl) {
        try {
            // Convertir data URL a ArrayBuffer
            const base64 = dataUrl.split(',')[1];
            const binaryString = atob(base64);
            const bytes = new Uint8Array(binaryString.length);

            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }

            // Buscar información de resolución en JFIF (JPEG)
            const dpi = this.findJFIFDPI(bytes) || this.findEXIFDPI(bytes);

            return dpi || this.defaultDPI;
        } catch (error) {
            console.warn('No se pudo extraer DPI de EXIF, usando valor por defecto:', error);
            return this.defaultDPI;
        }
    }

    /**
     * Busca DPI en el segmento JFIF de un JPEG
     * @param {Uint8Array} bytes - Bytes de la imagen
     * @returns {number|null} - DPI encontrado o null
     */
    findJFIFDPI(bytes) {
        try {
            // Buscar marcador JFIF (0xFFE0)
            for (let i = 0; i < bytes.length - 16; i++) {
                if (bytes[i] === 0xFF && bytes[i + 1] === 0xE0) {
                    // Verificar identificador JFIF
                    if (bytes[i + 4] === 0x4A && bytes[i + 5] === 0x46 &&
                        bytes[i + 6] === 0x49 && bytes[i + 7] === 0x46) {

                        const densityUnits = bytes[i + 11];
                        const xDensity = (bytes[i + 12] << 8) | bytes[i + 13];
                        const yDensity = (bytes[i + 14] << 8) | bytes[i + 15];

                        // densityUnits: 0 = sin unidades, 1 = DPI, 2 = DPC (dots per cm)
                        if (densityUnits === 1 && xDensity > 0) {
                            return xDensity;
                        } else if (densityUnits === 2 && xDensity > 0) {
                            // Convertir DPC a DPI (1 inch = 2.54 cm)
                            return Math.round(xDensity * 2.54);
                        }
                    }
                }
            }
        } catch (error) {
            console.warn('Error buscando JFIF DPI:', error);
        }
        return null;
    }

    /**
     * Busca DPI en el segmento EXIF
     * @param {Uint8Array} bytes - Bytes de la imagen
     * @returns {number|null} - DPI encontrado o null
     */
    findEXIFDPI(bytes) {
        try {
            // Buscar marcador EXIF (0xFFE1)
            for (let i = 0; i < bytes.length - 8; i++) {
                if (bytes[i] === 0xFF && bytes[i + 1] === 0xE1) {
                    // Verificar identificador EXIF
                    if (bytes[i + 4] === 0x45 && bytes[i + 5] === 0x78 &&
                        bytes[i + 6] === 0x69 && bytes[i + 7] === 0x66) {

                        // EXIF parsing completo es complejo, usaremos un método simplificado
                        // En una implementación real, se usaría una librería como exif-js
                        return null;
                    }
                }
            }
        } catch (error) {
            console.warn('Error buscando EXIF DPI:', error);
        }
        return null;
    }

    /**
     * Obtiene el nombre del formato desde el MIME type
     * @param {string} mimeType - MIME type del archivo
     * @returns {string} - Nombre del formato
     */
    getFormatFromType(mimeType) {
        const formats = {
            'image/jpeg': 'JPEG',
            'image/png': 'PNG',
            'image/gif': 'GIF',
            'image/bmp': 'BMP',
            'image/tiff': 'TIFF',
            'image/webp': 'WebP',
            'image/svg+xml': 'SVG'
        };
        return formats[mimeType] || 'Desconocido';
    }

    /**
     * Formatea el tamaño del archivo en una unidad legible
     * @param {number} bytes - Tamaño en bytes
     * @returns {string} - Tamaño formateado
     */
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    }

    /**
     * Valida si un archivo es una imagen soportada
     * @param {File} file - Archivo a validar
     * @returns {boolean} - true si es válido
     */
    isValidImageFile(file) {
        const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/tiff', 'image/webp'];
        return validTypes.includes(file.type);
    }
}
