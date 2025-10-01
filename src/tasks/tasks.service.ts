import { Injectable } from "@nestjs/common";

export interface User {
    name: string;
    age: number;
}

@Injectable({})
export class TasksService {
    getTasks(): User{
        return {
            name: 'Jonh',
            age: 20
        }
    }

    createTask(){
        return 'creando tarea';
    }
    updateTask(){
        return 'actualizando tarea';
    }
    deleteTask(){
        return 'Eliminando tareassss';
    }
}