import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProgressDto, CreateCommentDto, UpdateCommentDto } from './dto/progress.dto';

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  // ============= VIDEO PROGRESS =============

  async updateProgress(userId: string, videoId: string, dto: UpdateProgressDto) {
    const video = await this.prisma.video.findUnique({ where: { id: videoId } });
    
    if (!video) {
      throw new NotFoundException('Video not found');
    }

    return this.prisma.videoProgress.upsert({
      where: {
        userId_videoId: {
          userId,
          videoId,
        },
      },
      update: {
        watchedSeconds: dto.watchedSeconds,
        completed: dto.completed || false,
        lastWatchedAt: new Date(),
      },
      create: {
        userId,
        videoId,
        watchedSeconds: dto.watchedSeconds,
        completed: dto.completed || false,
      },
    });
  }

  async getProgress(userId: string, videoId: string) {
    return this.prisma.videoProgress.findUnique({
      where: {
        userId_videoId: {
          userId,
          videoId,
        },
      },
    });
  }

  async getCourseProgress(userId: string, courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          include: {
            videos: {
              include: {
                progress: {
                  where: { userId },
                },
              },
            },
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    let totalVideos = 0;
    let completedVideos = 0;

    course.modules.forEach(module => {
      module.videos.forEach(video => {
        totalVideos++;
        if (video.progress.length > 0 && video.progress[0].completed) {
          completedVideos++;
        }
      });
    });

    const percentage = totalVideos > 0 ? (completedVideos / totalVideos) * 100 : 0;

    return {
      courseId,
      totalVideos,
      completedVideos,
      percentage: Math.round(percentage),
    };
  }

  // ============= COMMENTS =============

  async createComment(userId: string, videoId: string, dto: CreateCommentDto) {
    const video = await this.prisma.video.findUnique({ where: { id: videoId } });
    
    if (!video) {
      throw new NotFoundException('Video not found');
    }

    return this.prisma.comment.create({
      data: {
        userId,
        videoId,
        content: dto.content,
      },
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
    });
  }

  async getVideoComments(videoId: string) {
    return this.prisma.comment.findMany({
      where: { videoId },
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
    });
  }

  async updateComment(id: string, userId: string, dto: UpdateCommentDto) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    if (comment.userId !== userId) {
      throw new NotFoundException('Not authorized to update this comment');
    }

    return this.prisma.comment.update({
      where: { id },
      data: { content: dto.content },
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
    });
  }

  async deleteComment(id: string, userId: string, userRole: string) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    // Only allow user to delete own comment or admin to delete any
    if (comment.userId !== userId && userRole !== 'ADMIN') {
      throw new NotFoundException('Not authorized to delete this comment');
    }

    return this.prisma.comment.delete({ where: { id } });
  }
}
