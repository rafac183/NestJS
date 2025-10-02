import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}
    getUsers(){
        return this.prisma.userss.findMany();
    }

    createUser(user: CreateUserDto){
        return this.prisma.userss.create({data:user})
    }
}
