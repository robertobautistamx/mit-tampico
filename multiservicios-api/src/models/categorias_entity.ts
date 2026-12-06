import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import type { Relation } from 'typeorm';
import { Producto } from './productos_entity';
import { ImageGallery } from './image_gallery_entity';

@Entity('categorias')
export class Categoria {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ length: 100 })
    nombre!: string;

    @OneToMany(() => Producto, producto => producto.categoria)
    productos!: Relation<Producto[]>;

    @CreateDateColumn({ name: 'created_at' })
    created_at!: Date;

    @OneToMany(() => ImageGallery, image => image.categoria)
    imagenes!: Relation<ImageGallery[]>;
}