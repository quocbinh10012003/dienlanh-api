import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    UploadedFile,
    UseInterceptors,
    NotFoundException,
} from '@nestjs/common';
import { NewsService } from './news.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, parse, join } from 'path';
import * as sharp from 'sharp';
import * as fs from 'fs/promises';

@Controller('news')
export class NewsController {
    constructor(private readonly newsService: NewsService) { }

    @Get()
    findAll() {
        return this.newsService.findAll();
    }

    @Get('slug/:slug')
    findBySlug(@Param('slug') slug: string) {
        return this.newsService.findBySlug(slug);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.newsService.findOne(+id);
    }

    // === CREATE NEWS ===
    @Post()
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, callback) => {
                    const uniqueSuffix =
                        Date.now() + '-' + Math.round(Math.random() * 1e9);
                    const ext = extname(file.originalname);
                    callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
                },
            }),
        }),
    )
    async create(@Body() body: any, @UploadedFile() file: Express.Multer.File) {
        let imgUrl: string | null = null;

        if (file) {
            const { name } = parse(file.filename);
            const webpPath = join('uploads', `${name}.webp`);

            // convert sang webp
            await sharp(file.path)
                .resize(800)
                .webp({ quality: 80 })
                .toFile(webpPath);

            // xoá file gốc
            try {
                await fs.unlink(file.path);
            } catch (e: any) {
                console.warn(`Không xoá được file gốc ${file.path}:`, e.message);
            }

            imgUrl = `/${webpPath}`;
        }

        return this.newsService.create({
            ...body,
            img: imgUrl,
        });
    }

    // === UPDATE NEWS ===
    @Put(':id')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, callback) => {
                    const uniqueSuffix =
                        Date.now() + '-' + Math.round(Math.random() * 1e9);
                    const ext = extname(file.originalname);
                    callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
                },
            }),
        }),
    )
    async update(
        @Param('id') id: string,
        @Body() body: any,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        let imgUrl: string | undefined;

        if (file) {
            const { name } = parse(file.filename);
            const webpPath = join('uploads', `${name}.webp`);

            await sharp(file.path)
                .resize(800)
                .webp({ quality: 80 })
                .toFile(webpPath);

            try {
                await fs.unlink(file.path);
            } catch (e: any) {
                console.warn(`Không xoá được file gốc ${file.path}:`, e.message);
            }

            imgUrl = `/${webpPath}`;

            // xoá ảnh cũ (nếu có)
            const oldNews = await this.newsService.findOne(+id);
            if (oldNews?.img) {
                try {
                    await fs.unlink(`.${oldNews.img}`);
                } catch (e: any) {
                    console.warn(
                        `Không xoá được ảnh cũ ${oldNews.img}:`,
                        e.message,
                    );
                }
            }
        }

        return this.newsService.update(+id, {
            ...body,
            ...(imgUrl && { img: imgUrl }),
        });
    }

    // === DELETE NEWS ===
    @Delete(':id')
    async delete(@Param('id') id: string) {
        const news = await this.newsService.findOne(+id);
        if (!news) throw new NotFoundException('Tin tức không tồn tại');

        // xóa ảnh trong thư mục nếu có
        if (news.img) {
            try {
                await fs.unlink(`.${news.img}`);
            } catch (e: any) {
                console.warn(`Không xoá được ảnh ${news.img}:`, e.message);
            }
        }

        return this.newsService.delete(+id);
    }
}
