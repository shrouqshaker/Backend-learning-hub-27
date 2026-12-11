import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CoursesService } from '../courses/courses.service.js';
import type { Lesson } from './interfaces/lesson.interface.js';
import type { CreateLessonDto } from './dto/create-lesson.dto.js';
import type { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Injectable()
export class LessonsService {
  private lessons: Lesson[] = [];
  private nextId = 1;

  constructor(private readonly coursesService: CoursesService) {}

  create(courseId: string, { title, content, order }: CreateLessonDto): Lesson {
    const course = this.coursesService.findOne(courseId);
    this.checkOrder(course.id, order);
    const lesson: Lesson = {
      id: this.nextId++,
      title,
      content,
      order,
      courseId: course.id,
    };
    this.lessons.push(lesson);
    return lesson;
  }

  findAll(courseId: string): Lesson[] {
    this.coursesService.findOne(courseId);
    return this.lessons
      .filter((lesson) => lesson.courseId === Number(courseId))
      .sort((a, b) => a.order - b.order);
  }

  private findOne(id: string): Lesson {
    const lesson = this.lessons.find((item) => item.id === Number(id));
    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }
    return lesson;
  }

  private checkOrder(courseId: number, order: number, exceptId?: number): void {
    for (const lesson of this.lessons) {
      if (
        lesson.courseId === courseId &&
        lesson.order === order &&
        lesson.id !== exceptId
      ) {
        throw new BadRequestException(
          'This order is already used in the course',
        );
      }
    }
  }

  update(id: string, dto: UpdateLessonDto): Lesson {
    const lesson = this.findOne(id);
    if (dto.order !== undefined) {
      this.checkOrder(lesson.courseId, dto.order, lesson.id);
      lesson.order = dto.order;
    }
    if (dto.title !== undefined) {
      lesson.title = dto.title;
    }
    if (dto.content !== undefined) {
      lesson.content = dto.content;
    }
    return lesson;
  }

  remove(id: string): void {
    this.findOne(id);
    this.lessons = this.lessons.filter((lesson) => lesson.id !== Number(id));
  }

  reorder(courseId: string, lessonIds: number[]): Lesson[] {
    const lessons = this.findAll(courseId);
    if (!Array.isArray(lessonIds) || lessonIds.length !== lessons.length) {
      throw new BadRequestException('Send all lesson IDs');
    }

    const orderedLessons: Lesson[] = [];

    for (const id of lessonIds) {
      const lesson = lessons.find((lesson) => lesson.id === id);

      if (!lesson) {
        throw new BadRequestException('Lesson does not belong to this course');
      }
      if (orderedLessons.includes(lesson)) {
        throw new BadRequestException('Lesson ID is repeated');
      }

      orderedLessons.push(lesson);
    }

    for (let i = 0; i < orderedLessons.length; i++) {
      orderedLessons[i].order = i + 1;
    }

    return this.findAll(courseId);
  }

  removeCourse(courseId: string): void {
    this.coursesService.remove(courseId);
    this.lessons = this.lessons.filter(
      (lesson) => lesson.courseId !== Number(courseId),
    );
  }
}
