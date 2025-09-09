import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Products } from '../database/entities/product.entity';

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Products)
        private readonly productRepo: Repository<Products>,
    ) { }

    findAll() {
        return this.productRepo.find();
    }

    findOne(id: number) {
        return this.productRepo.findOneBy({ id });
    }

    create(data: Partial<Products>) {
        const product = this.productRepo.create(data);
        return this.productRepo.save(product);
    }

    async update(id: number, data: Partial<Products>) {
        try {
            console.log('🛠 Updating product:', id, data);

            const product = await this.productRepo.findOne({ where: { id } });
            if (!product) {
                console.error('❌ Product not found with id:', id);
                throw new Error('Product not found');
            }

            if (data.img === undefined) {
                delete data.img;
            }

            Object.assign(product, data);
            console.log('✅ Final merged product before save:', product);

            return await this.productRepo.save(product);
        } catch (err) {
            console.error('🔥 Update product error:', err);
            throw err;
        }
    }





    delete(id: number) {
        return this.productRepo.delete(id);
    }
}
