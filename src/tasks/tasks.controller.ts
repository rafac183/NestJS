import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('/tasks')
export class TasksController {
    tasksService: TasksService

    constructor(tasksService: TasksService){
        this.tasksService = tasksService;
    }
    @Get()
    getAllTasks(@Query() query: any){
        console.log(query)
        return this.tasksService.getTasks();
    }
    @Get('/:id')
    getTasks(@Param('id') id:string){
        console.log(id)
        return this.tasksService.getTask(parseInt(id));
    }
    @Post()
    createTasks(@Body() task: any){
        return this.tasksService.createTask(task);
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
