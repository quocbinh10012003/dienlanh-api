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
} from '@nestjs/common';
import { ProductService } from './product.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, parse, join } from 'path';
import * as sharp from 'sharp';
import * as fs from 'fs/promises';

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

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
                .webp({ quality: 75 })
                .toFile(webpPath);

            // xoá file gốc
            try {
                await fs.unlink(file.path);
                console.log(` Đã xoá file gốc: ${file.path}`);
            } catch (e: any) {
                console.warn(` Không xoá được file gốc ${file.path}:`, e.message);
            }

            imgUrl = webpPath;
        }

        return this.productService.create({
            ...body,
            img: imgUrl,
        });
    }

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
                .webp({ quality: 75 })
                .toFile(webpPath);

            try {
                await fs.unlink(file.path);

            } catch (e: any) {
                console.warn(`Không xoá được file gốc ${file.path}:`, e.message);
            }

            imgUrl = webpPath;
        }

        return this.productService.update(+id, {
            ...body,
            img: imgUrl,
        });
    }

    @Get()
    findAll() {
        return this.productService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.productService.findOne(+id);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.productService.delete(+id);
    }
}
