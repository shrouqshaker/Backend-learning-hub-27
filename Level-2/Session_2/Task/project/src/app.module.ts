import { Module } from '@nestjs/common';
import { CoursesModule } from './courses/courses.module.js';
import { LessonsModule } from './lessons/lessons.module.js';

@Module({
  imports: [CoursesModule, LessonsModule],
})
export class AppModule {}
