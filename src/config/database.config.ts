import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Products } from '../database/entities/product.entity';
import { Contacts } from '../database/entities/contact.entity';
import { News } from '../database/entities/news.entity';
import { Users } from '../database/entities/user.entity';

export const databaseConfig: TypeOrmModuleOptions = {
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'username',      // Thay bằng tài khoản MySQL thật
    password: 'password',
    database: 'nguyentin_db',  // Tạo DB tên này trong WAMP
    entities: [Products, Contacts, News, Users],
    synchronize: true,         // Chỉ nên bật ở môi trường dev!
};
