import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { StreamingService } from './streaming.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('streams')
export class StreamingController {
  constructor(private readonly streamingService: StreamingService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createStream(@Req() req, @Body() createStreamDto: any) {
    return this.streamingService.createStream(req.user.sub, createStreamDto);
  }

  @Get('live')
  async getLiveStreams(
    @Query('category') category?: string,
    @Query('skip') skip?: number,
    @Query('take') take?: number,
  ) {
    return this.streamingService.getLiveStreams(category, skip, take);
  }

  @Get('user/:userId')
  async getUserStreams(@Param('userId') userId: string) {
    return this.streamingService.getUserStreams(userId);
  }

  @Get(':id')
  async getStream(@Param('id') id: string) {
    return this.streamingService.getStream(id);
  }

  @Post(':streamId/clips')
  @UseGuards(JwtAuthGuard)
  async createClip(
    @Req() req,
    @Param('streamId') streamId: string,
    @Body() createClipDto: any,
  ) {
    return this.streamingService.createClip(req.user.sub, streamId, createClipDto);
  }

  @Patch(':id/viewers')
  async updateViewers(@Param('id') id: string, @Body('count') count: number) {
    return this.streamingService.updateViewerCount(id, count);
  }
}
