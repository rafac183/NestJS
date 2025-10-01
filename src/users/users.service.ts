import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    private users: any = [
        {
            id: 1,
            name: 'Jonh Doe',
            phone: '124'
        },
        {
            id: 2,
            name: 'Jane Doe',
            phone: '125'
        }
    ]
    getUsers(){
        return this.users;
    }

    createUser(user: CreateUserDto){
        this.users.push(user)
        return {
            id: this.users.length + 1,
            ...user
        }
    }
}
