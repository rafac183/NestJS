import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { ProyectsModule } from './proyects/proyects.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { HelloController } from './hello/hello.controller';
import { HelloController } from './hello/hello.controller';

@Module({
  imports: [TasksModule, ProyectsModule, AuthModule, UsersModule],
  controllers: [HelloController],
})

export class AppModule {}