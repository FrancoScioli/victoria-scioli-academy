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
import { CoursesService } from './courses.service';
import { 
  CreateCourseDto, 
  UpdateCourseDto, 
  CreateModuleDto, 
  UpdateModuleDto,
  CreateVideoDto,
  UpdateVideoDto
} from './dto/courses.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('courses')
export class CoursesController {
  constructor(private coursesService: CoursesService) {}

  // ============= PUBLIC ENDPOINTS =============

  @Get()
  async getAllCourses(@Req() req) {
    const userId = req.user?.sub;
    const userRole = req.user?.role;
    return this.coursesService.getAllCourses(userId, userRole);
  }

  @Get(':slug')
  async getCourseBySlug(@Param('slug') slug: string, @Req() req) {
    const userId = req.user?.sub;
    const userRole = req.user?.role;
    return this.coursesService.getCourseBySlug(slug, userId, userRole);
  }

  @Get('videos/:id')
  async getVideo(@Param('id') id: string, @Req() req) {
    const userId = req.user?.sub;
    const userRole = req.user?.role;
    return this.coursesService.getVideo(id, userId, userRole);
  }

  // ============= ADMIN ENDPOINTS =============

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async createCourse(@Body() dto: CreateCourseDto) {
    return this.coursesService.createCourse(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async updateCourse(@Param('id') id: string, @Body() dto: UpdateCourseDto) {
    return this.coursesService.updateCourse(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async deleteCourse(@Param('id') id: string) {
    return this.coursesService.deleteCourse(id);
  }

  // ============= MODULE ENDPOINTS =============

  @Post(':courseId/modules')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async createModule(
    @Param('courseId') courseId: string,
    @Body() dto: CreateModuleDto
  ) {
    return this.coursesService.createModule(courseId, dto);
  }

  @Put('modules/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async updateModule(@Param('id') id: string, @Body() dto: UpdateModuleDto) {
    return this.coursesService.updateModule(id, dto);
  }

  @Delete('modules/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async deleteModule(@Param('id') id: string) {
    return this.coursesService.deleteModule(id);
  }

  // ============= VIDEO ENDPOINTS =============

  @Post('modules/:moduleId/videos')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async createVideo(
    @Param('moduleId') moduleId: string,
    @Body() dto: CreateVideoDto
  ) {
    return this.coursesService.createVideo(moduleId, dto);
  }

  @Put('videos/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async updateVideo(@Param('id') id: string, @Body() dto: UpdateVideoDto) {
    return this.coursesService.updateVideo(id, dto);
  }

  @Delete('videos/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async deleteVideo(@Param('id') id: string) {
    return this.coursesService.deleteVideo(id);
  }
}
