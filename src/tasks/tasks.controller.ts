import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { CreateTaskDto } from './dto/create-task.dto';
import type { UpdateTaskDto } from './dto/update-task.dto';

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
    createTasks(@Body() task: CreateTaskDto){
        return this.tasksService.createTask(task);
    }
    @Patch()
    updateTasks(@Body() task: UpdateTaskDto){
        return this.tasksService.updateTask(task);
        
    }
    @Delete()
    deleteTasks(){
        return this.tasksService.deleteTask();
        
    }
}
