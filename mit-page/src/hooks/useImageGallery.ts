import { useState, useEffect, useCallback } from 'react';
import type { ImageGalleryItem } from '../interfaces/image_gallery/imageGallery';
import { STATIC_IMAGES } from '../constants/staticImages';

export const useImageGallery = () => {
    // Inicialización de estado con datos estáticos
    const [images, setImages] = useState<ImageGalleryItem[]>(STATIC_IMAGES);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchImages = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            /* 
            // =========================================================================
            // CÓDIGO DE ACCESO A BASE DE DATOS / API (COMENTADO POR SOLICITUD DE USUARIO)
            // =========================================================================
            const apiBase = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';
            const response = await fetch(`${apiBase}/image_gallery`);
            if (!response.ok) {
                throw new Error(`Error al obtener las imágenes: ${response.statusText}`);
            }
            const data = await response.json();
            // La API puede devolver { value: [...], Count: N } o directamente un array
            const items = Array.isArray(data) ? data : (data.value ?? []);
            setImages(items);
            // =========================================================================
            */

            // Uso de imágenes estáticas
            setImages(STATIC_IMAGES);
        } catch (err: any) {
            setError(err.message || 'Error de conexión con el servidor de la API.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // fetchImages(); // Comentado para usar imágenes estáticas sin consultar BD al cargar
    }, [fetchImages]);

    return { images, loading, error, refetch: fetchImages };
};

export const useImageGalleryItem = (id: number) => {
    const staticItem = STATIC_IMAGES.find(img => img.id === id) || null;
    const [image, setImage] = useState<ImageGalleryItem | null>(staticItem);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchImage = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            /*
            // =========================================================================
            // CÓDIGO DE ACCESO A BASE DE DATOS / API (COMENTADO POR SOLICITUD DE USUARIO)
            // =========================================================================
            const apiBase = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';
            const response = await fetch(`${apiBase}/image_gallery/${id}`);
            if (!response.ok) {
                throw new Error(`Error al obtener la imagen: ${response.statusText}`);
            }
            const data = await response.json();
            setImage(data);
            // =========================================================================
            */

            const item = STATIC_IMAGES.find(img => img.id === id) || null;
            setImage(item);
        } catch (err: any) {
            setError(err.message || 'Error de conexión con el servidor de la API.');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        // fetchImage(); // Comentado para usar imagen estática sin consultar BD al cargar
    }, [fetchImage]);

    return { image, loading, error, refetch: fetchImage };
};
