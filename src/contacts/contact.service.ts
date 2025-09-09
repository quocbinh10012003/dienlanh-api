import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contacts } from '../database/entities/contact.entity';

@Injectable()
export class ContactService {
    constructor(
        @InjectRepository(Contacts)
        private readonly contactRepo: Repository<Contacts>,
    ) { }

    findAll() {
        return this.contactRepo.find();
    }

    findOne(id: number) {
        return this.contactRepo.findOneBy({ id });
    }

    create(data: Partial<Contacts>) {
        const contact = this.contactRepo.create(data);
        return this.contactRepo.save(contact);
    }

    delete(id: number) {
        return this.contactRepo.delete(id);
    }
}
