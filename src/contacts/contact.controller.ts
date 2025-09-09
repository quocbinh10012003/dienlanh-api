import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { ContactService } from './contact.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';

@UseGuards(JwtAuthGuard)

@Controller('contacts')
export class ContactController {
    constructor(private readonly contactService: ContactService) { }

    @Get()
    findAll() {
        return this.contactService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.contactService.findOne(+id);
    }

    @Post()
    create(@Body() body: any) {
        return this.contactService.create(body);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.contactService.delete(+id);
    }
}
