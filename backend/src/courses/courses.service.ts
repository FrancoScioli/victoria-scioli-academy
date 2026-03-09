import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { 
  CreateCourseDto, 
  UpdateCourseDto, 
  CreateModuleDto, 
  UpdateModuleDto,
  CreateVideoDto,
  UpdateVideoDto
} from './dto/courses.dto';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  // ============= COURSES =============
  
  async createCourse(dto: CreateCourseDto) {
    const slug = this.generateSlug(dto.title);
    
    return this.prisma.course.create({
      data: {
        ...dto,
        slug,
      },
      include: {
        modules: {
          include: {
            videos: true,
          },
        },
      },
    });
  }

  async getAllCourses(userId?: string, userRole?: string) {
    const where: any = {};
    
    // If not admin, only show published courses
    if (userRole !== 'ADMIN') {
      where.published = true;
    }

    const courses = await this.prisma.course.findMany({
      where,
      include: {
        modules: {
          include: {
            videos: {
              where: userRole !== 'ADMIN' ? { published: true } : {},
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { order: 'asc' },
    });

    // Filter courses based on user subscription
    if (userId && userRole !== 'ADMIN') {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        include: { subscription: true },
      });

      return courses.filter(course => {
        if (course.isFree) return true;
        if (user?.subscription?.status === 'ACTIVE' && 
            (user.subscription.plan === 'MONTHLY' || user.subscription.plan === 'ANNUAL')) {
          return true;
        }
        return false;
      });
    }

    return courses;
  }

  async getCourseBySlug(slug: string, userId?: string, userRole?: string) {
    const course = await this.prisma.course.findUnique({
      where: { slug },
      include: {
        modules: {
          include: {
            videos: {
              where: userRole !== 'ADMIN' ? { published: true } : {},
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    // Check access permissions
    if (userRole !== 'ADMIN' && !course.isFree) {
      if (!userId) {
        throw new ForbiddenException('Login required to access this course');
      }

      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        include: { subscription: true },
      });

      if (user?.subscription?.status !== 'ACTIVE' || 
          user.subscription.plan === 'FREE') {
        throw new ForbiddenException('Active subscription required to access this course');
      }
    }

    return course;
  }

  async updateCourse(id: string, dto: UpdateCourseDto) {
    const course = await this.prisma.course.findUnique({ where: { id } });
    
    if (!course) {
      throw new NotFoundException('Course not found');
    }

    const updateData: any = { ...dto };
    
    if (dto.title) {
      updateData.slug = this.generateSlug(dto.title);
    }

    return this.prisma.course.update({
      where: { id },
      data: updateData,
      include: {
        modules: {
          include: {
            videos: true,
          },
        },
      },
    });
  }

  async deleteCourse(id: string) {
    const course = await this.prisma.course.findUnique({ where: { id } });
    
    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return this.prisma.course.delete({ where: { id } });
  }

  // ============= MODULES =============

  async createModule(courseId: string, dto: CreateModuleDto) {
    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    
    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return this.prisma.module.create({
      data: {
        ...dto,
        courseId,
      },
      include: {
        videos: true,
      },
    });
  }

  async updateModule(id: string, dto: UpdateModuleDto) {
    const module = await this.prisma.module.findUnique({ where: { id } });
    
    if (!module) {
      throw new NotFoundException('Module not found');
    }

    return this.prisma.module.update({
      where: { id },
      data: dto,
      include: {
        videos: true,
      },
    });
  }

  async deleteModule(id: string) {
    const module = await this.prisma.module.findUnique({ where: { id } });
    
    if (!module) {
      throw new NotFoundException('Module not found');
    }

    return this.prisma.module.delete({ where: { id } });
  }

  // ============= VIDEOS =============

  async createVideo(moduleId: string, dto: CreateVideoDto) {
    const module = await this.prisma.module.findUnique({ where: { id: moduleId } });
    
    if (!module) {
      throw new NotFoundException('Module not found');
    }

    return this.prisma.video.create({
      data: {
        ...dto,
        moduleId,
      },
    });
  }

  async getVideo(id: string, userId?: string, userRole?: string) {
    const video = await this.prisma.video.findUnique({
      where: { id },
      include: {
        module: {
          include: {
            course: true,
          },
        },
        progress: userId ? {
          where: { userId },
        } : false,
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                image: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!video) {
      throw new NotFoundException('Video not found');
    }

    // Check access permissions
    if (userRole !== 'ADMIN' && !video.module.course.isFree) {
      if (!userId) {
        throw new ForbiddenException('Login required to access this video');
      }

      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        include: { subscription: true },
      });

      if (user?.subscription?.status !== 'ACTIVE' || 
          user.subscription.plan === 'FREE') {
        throw new ForbiddenException('Active subscription required to access this video');
      }
    }

    return video;
  }

  async updateVideo(id: string, dto: UpdateVideoDto) {
    const video = await this.prisma.video.findUnique({ where: { id } });
    
    if (!video) {
      throw new NotFoundException('Video not found');
    }

    return this.prisma.video.update({
      where: { id },
      data: dto,
    });
  }

  async deleteVideo(id: string) {
    const video = await this.prisma.video.findUnique({ where: { id } });
    
    if (!video) {
      throw new NotFoundException('Video not found');
    }

    return this.prisma.video.delete({ where: { id } });
  }

  // ============= HELPERS =============

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }
}
