import {
  Controller,
  Get,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { DiscoveryService } from './discovery.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('discovery')
export class DiscoveryController {
  constructor(private readonly discoveryService: DiscoveryService) {}

  @Get('feed')
  async getFeed(
    @Query('skip') skip?: number,
    @Query('take') take?: number,
    @Query('userId') userId?: string,
  ) {
    return this.discoveryService.getFeed(userId, skip, take);
  }

  @Get('trending')
  async getTrending(@Query('category') category?: string) {
    return this.discoveryService.getTrending(category);
  }

  @Get('recommendations')
  @UseGuards(JwtAuthGuard)
  async getRecommendations(@Req() req) {
    return this.discoveryService.getRecommendations(req.user.sub);
  }

  @Get('search')
  async search(
    @Query('q') query: string,
    @Query('category') category?: string,
  ) {
    return this.discoveryService.searchStreams(query, category);
  }
}
