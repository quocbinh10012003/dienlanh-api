import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from '../database/entities/user.entity';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(Users)
        private readonly userRepo: Repository<Users>,
    ) { }

    findAll() {
        return this.userRepo.find();
    }

    findByUsername(username: string) {
        return this.userRepo.findOneBy({ username });
    }

    create(data: Partial<Users>) {
        const user = this.userRepo.create(data);
        return this.userRepo.save(user);
    }

    delete(id: number) {
        return this.userRepo.delete(id);
    }
}
