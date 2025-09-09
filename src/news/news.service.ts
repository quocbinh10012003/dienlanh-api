import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { News } from '../database/entities/news.entity';
import slugify from 'slugify';
import { CreateNewsDto } from '../dto/create-news.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class NewsService {
    constructor(
        @InjectRepository(News)
        private readonly newsRepo: Repository<News>,
    ) { }

    findAll() {
        return this.newsRepo.find();
    }

    findOne(id: number) {
        return this.newsRepo.findOneBy({ id });
    }
    async findBySlug(slug: string): Promise<News> {
        const news = await this.newsRepo.findOneBy({ slug });

        if (!news) {
            throw new NotFoundException(`Không tìm thấy bài viết với slug: ${slug}`);
        }

        return news;
    }
    create(createNewsDto: CreateNewsDto): Promise<News> {
        const news = this.newsRepo.create({
            ...createNewsDto,
            slug: slugify(createNewsDto.title, { lower: true, strict: true }),
        });
        return this.newsRepo.save(news);
    }


    async update(id: number, data: Partial<News>) {
        const news = await this.newsRepo.preload({
            id,
            ...data,
        });
        if (!news) {
            throw new NotFoundException(`News ${id} không tồn tại`);
        }
        return this.newsRepo.save(news);
    }

    delete(id: number) {
        return this.newsRepo.delete(id);
    }
}




