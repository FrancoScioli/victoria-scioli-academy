import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  UseGuards, 
  Req 
} from '@nestjs/common';
import { ProgressService } from './progress.service';
import { UpdateProgressDto, CreateCommentDto, UpdateCommentDto } from './dto/progress.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('progress')
@UseGuards(JwtAuthGuard)
export class ProgressController {
  constructor(private progressService: ProgressService) {}

  // ============= VIDEO PROGRESS =============

  @Post('videos/:videoId')
  async updateProgress(
    @Req() req,
    @Param('videoId') videoId: string,
    @Body() dto: UpdateProgressDto
  ) {
    return this.progressService.updateProgress(req.user.sub, videoId, dto);
  }

  @Get('videos/:videoId')
  async getProgress(@Req() req, @Param('videoId') videoId: string) {
    return this.progressService.getProgress(req.user.sub, videoId);
  }

  @Get('courses/:courseId')
  async getCourseProgress(@Req() req, @Param('courseId') courseId: string) {
    return this.progressService.getCourseProgress(req.user.sub, courseId);
  }

  // ============= COMMENTS =============

  @Post('videos/:videoId/comments')
  async createComment(
    @Req() req,
    @Param('videoId') videoId: string,
    @Body() dto: CreateCommentDto
  ) {
    return this.progressService.createComment(req.user.sub, videoId, dto);
  }

  @Get('videos/:videoId/comments')
  async getVideoComments(@Param('videoId') videoId: string) {
    return this.progressService.getVideoComments(videoId);
  }

  @Put('comments/:id')
  async updateComment(
    @Req() req,
    @Param('id') id: string,
    @Body() dto: UpdateCommentDto
  ) {
    return this.progressService.updateComment(id, req.user.sub, dto);
  }

  @Delete('comments/:id')
  async deleteComment(@Req() req, @Param('id') id: string) {
    return this.progressService.deleteComment(id, req.user.sub, req.user.role);
  }
}
