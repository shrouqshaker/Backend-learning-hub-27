import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';
import { ReorderLessonsDto } from './dto/reorder-lessons.dto.js';

@Controller()
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Post('courses/:courseId/lessons')
  create(@Param('courseId') courseId: string, @Body() dto: CreateLessonDto) {
    return this.lessonsService.create(courseId, dto);
  }

  @Get('courses/:courseId/lessons')
  findAll(@Param('courseId') courseId: string) {
    return this.lessonsService.findAll(courseId);
  }

  @Patch('courses/:courseId/lessons/reorder')
  reorder(@Param('courseId') courseId: string, @Body() dto: ReorderLessonsDto) {
    return this.lessonsService.reorder(courseId, dto.lessonIds);
  }

  @Patch('lessons/:id')
  update(@Param('id') id: string, @Body() dto: UpdateLessonDto) {
    return this.lessonsService.update(id, dto);
  }

  @Delete('lessons/:id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    this.lessonsService.remove(id);
  }

  @Delete('courses/:courseId')
  @HttpCode(204)
  removeCourse(@Param('courseId') courseId: string) {
    this.lessonsService.removeCourse(courseId);
  }
}
