import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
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
}
