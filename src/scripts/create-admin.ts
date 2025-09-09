// src/scripts/create-admin.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { Users } from '../database/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const repo = app.get('UsersRepository') as Repository<Users>;

    const exists = await repo.findOne({ where: { username: 'admin' } });
    if (exists) {
        console.log('Admin đã tồn tại');
        process.exit(0);
    }

    const password = await bcrypt.hash('123456', 10);
    const user = repo.create({ username: 'admin', password });
    await repo.save(user);

    console.log('✅ Tạo tài khoản admin thành công');
    process.exit(0);
}

bootstrap();
