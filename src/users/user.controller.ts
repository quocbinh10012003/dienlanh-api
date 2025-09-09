import { Controller, Get, Post, Param, Body, Delete } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    findAll() {
        return this.userService.findAll();
    }

    @Get(':username')
    findByUsername(@Param('username') username: string) {
        return this.userService.findByUsername(username);
    }

    @Post()
    create(@Body() body: any) {
        return this.userService.create(body);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.userService.delete(+id);
    }
}
