import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Products } from './database/entities/product.entity';
import { Contacts } from './database/entities/contact.entity';
import { News } from './database/entities/news.entity';
import { Users } from './database/entities/user.entity';

import { ProductModule } from './products/product.module';
import { ContactModule } from './contacts/contact.module';
import { NewsModule } from './news/news.module';
import { UserModule } from './users/user.module';

import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

// 👇 thêm 2 dòng này
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nguyentin_db',
      entities: [Products, Contacts, News, Users],
      synchronize: true, // ⚠️ không bật ở production
      logging: true,
    }),
    ConfigModule.forRoot({
      isGlobal: true, // 👈 để không cần import lại ở mỗi module
    }),
    JwtModule.register({
      secret: 'my_super_secret_token_key',  // 👉 nên đưa vào .env sau này
      signOptions: { expiresIn: '1h' },
    }),

    // 👇 thêm module này để serve ảnh
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    ProductModule,
    ContactModule,
    NewsModule,
    UserModule,
    AuthModule,
  ],
})
export class AppModule { }
