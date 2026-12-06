import type { ImageGalleryItem } from '../interfaces/image_gallery/imageGallery';

// Colección estática de imágenes y datos basada en la base de datos
export const STATIC_IMAGES: ImageGalleryItem[] = [
    {
        id: 1,
        titulo: "Reparación de aire acondicionado",
        descripcion: "Diagnóstico y reparación de equipos de aire acondicionado residencial y comercial.",
        image_url: "https://res.cloudinary.com/df7ejbrre/image/upload/v1784084508/imagen1_uelw0c.jpg",
        categoria: {
            id: 38,
            nombre: "Refrigeración"
        }
    },
    {
        id: 2,
        titulo: "Instalación de minisplit",
        descripcion: "Instalación profesional de equipos minisplit con acabados limpios y seguros, garantizando un funcionamiento eficiente y una mayor vida útil del equipo.",
        image_url: "https://res.cloudinary.com/df7ejbrre/image/upload/v1784085361/15_bdedaa.png",
        categoria: {
            id: 38,
            nombre: "Refrigeración"
        }
    },
    {
        id: 3,
        titulo: "Servicio Técnico en Computadoras",
        descripcion: "Mantenimiento preventivo y correctivo para computadoras y laptops, optimizando su rendimiento mediante limpieza, actualización y reparación de hardware y software.",
        image_url: "https://res.cloudinary.com/df7ejbrre/image/upload/v1784085361/i3_yrl5uw.jpg",
        categoria: {
            id: 39,
            nombre: "Sistemas Informáticos"
        }
    },
    {
        id: 4,
        titulo: "Instalación y Reemplazo de SSD",
        descripcion: "Mejora el rendimiento de tu computadora con la instalación de unidades SSD, migración de datos y actualización de componentes para mayor velocidad y confiabilidad.",
        image_url: "https://res.cloudinary.com/df7ejbrre/image/upload/v1784085361/ii_jmirot.jpg",
        categoria: {
            id: 39,
            nombre: "Sistemas Informáticos"
        }
    },
    {
        id: 5,
        titulo: "Mantenimiento e Instalaciones Eléctricas",
        descripcion: "Instalación, mantenimiento y diagnóstico de sistemas eléctricos, utilizando herramientas especializadas para garantizar seguridad y un funcionamiento óptimo.",
        image_url: "https://res.cloudinary.com/df7ejbrre/image/upload/v1784085361/electricidad_ixzrff.jpg",
        categoria: {
            id: 40,
            nombre: "Electricidad"
        }
    },
    {
        id: 6,
        titulo: "Mantenimiento de Refrigeración",
        descripcion: "Instalación de equipos de climatización con materiales de calidad y siguiendo las mejores prácticas para asegurar eficiencia y durabilidad.",
        image_url: "https://res.cloudinary.com/df7ejbrre/image/upload/v1784085361/14_wzzv9h.png",
        categoria: {
            id: 38,
            nombre: "Refrigeración"
        }
    }
];
