import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { CreateTaskDto } from './dto/create-task.dto';
import type { UpdateTaskDto } from './dto/update-task.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller('/tasks')
export class TasksController {
    tasksService: TasksService

    constructor(tasksService: TasksService){
        this.tasksService = tasksService;
    }
    @Get()
    @ApiOperation({summary: 'Get All Tasks'})
    @ApiResponse({status: 200, description: 'Return all Tasks'})
    @ApiResponse({status: 400, description: 'Forbiden'})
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
