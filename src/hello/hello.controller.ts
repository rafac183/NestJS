import { Controller, Get, HttpCode, Param, ParseBoolPipe, ParseIntPipe, Query, Req, Res, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ValidateUserPipe } from './pipe/validate-user/validate-user.pipe';
import { AuthGuard } from './guards/auth/auth.guard';

@Controller('/hello')
export class HelloController {
    @Get('/')
    index(@Req() request: Request, @Res() response: Response){
        console.log(request.url)
        response.status(400).json({
            message: 'Hello Word',
        });
    }

    @Get('new')
    @HttpCode(201)
    somethingNew(){
        return 'Something new'
    }
    @Get('notfound')
    @HttpCode(404)
    notFoundPage(){
        return '404 not found'
    }

    @Get('error')
    @HttpCode(505)
    errorPage() {
        return 'Error Route'
    }

    @Get('ticket/:num')
    getNumber(@Param('num', ParseIntPipe) num:number){
        return num + 14
    }

    @Get('active/:status')
    @UseGuards(AuthGuard)
    isUserActive(@Param('status', ParseBoolPipe) status: boolean){
        console.log(typeof status)
        return status
    }

    @Get('greed')
    @UseGuards(AuthGuard)
    greed(@Query(ValidateUserPipe) query: {name: string, age: number}){
        console.log(typeof query.name)
        console.log(typeof query.age)
        return `Hello ${query.name}, you are ${query.age+20} years old`;
    }
}
