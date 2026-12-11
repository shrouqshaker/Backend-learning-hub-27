import { Injectable, NotFoundException } from '@nestjs/common';
import type { Course } from './interfaces/course.interface.js';
import type { CreateCourseDto } from './dto/create-course.dto.js';
import type { UpdateCourseDto } from './dto/update-course.dto.js';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];
  private nextId = 1;

  create({
    title,
    description,
    instructor,
    category,
    duration,
  }: CreateCourseDto): Course {
    const course: Course = {
      id: this.nextId++,
      title,
      description,
      instructor,
      category,
      duration,
    };
    this.courses.push(course);
    return course;
  }

  findAll(search?: string, category?: string): Course[] {
    let result = this.courses;

    if (search) {
      const title = search.trim().toLowerCase();
      result = result.filter((course) =>
        course.title.toLowerCase().includes(title),
      );
    }

    if (category) {
      const categoryName = category.trim().toLowerCase();
      result = result.filter(
        (course) => course.category.toLowerCase() === categoryName,
      );
    }

    return result;
  }

  findOne(id: string): Course {
    const course = this.courses.find((item) => item.id === Number(id));
    if (!course) {
      throw new NotFoundException('Course not found');
    }
    return course;
  }

  update(id: string, dto: UpdateCourseDto): Course {
    const course = this.findOne(id);
    if (dto.title !== undefined) {
      course.title = dto.title;
    }
    if (dto.description !== undefined) {
      course.description = dto.description;
    }
    if (dto.instructor !== undefined) {
      course.instructor = dto.instructor;
    }
    if (dto.category !== undefined) {
      course.category = dto.category;
    }
    if (dto.duration !== undefined) {
      course.duration = dto.duration;
    }
    return course;
  }

  remove(id: string): void {
    this.findOne(id);
    this.courses = this.courses.filter((course) => course.id !== Number(id));
  }
}
