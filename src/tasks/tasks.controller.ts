import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('/tasks')
export class TasksController {
    tasksService: TasksService

    constructor(tasksService: TasksService){
        this.tasksService = tasksService;
    }
    @Get()
    getAllTasks(){
        return this.tasksService.getTasks();
    }
    @Post()
    createTasks(){
        return this.tasksService.createTask();
    }
    @Patch()
    updateTasks(){
        return this.tasksService.updateTask();
        
    }
    @Delete()
    deleteTasks(){
        return this.tasksService.deleteTask();
        
    }
}
