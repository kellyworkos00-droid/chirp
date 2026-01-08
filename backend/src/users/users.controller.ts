import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(@Query('skip') skip?: number, @Query('take') take?: number) {
    return this.usersService.findAll(skip, take);
  }

  @Get(':username')
  async findByUsername(@Param('username') username: string) {
    return this.usersService.findByUsername(username);
  }

  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Req() req, @Body() updateData: any) {
    return this.usersService.update(req.user.sub, updateData);
  }

  @Post('follow/:userId')
  @UseGuards(JwtAuthGuard)
  async follow(@Req() req, @Param('userId') userId: string) {
    return this.usersService.follow(req.user.sub, userId);
  }

  @Post('unfollow/:userId')
  @UseGuards(JwtAuthGuard)
  async unfollow(@Req() req, @Param('userId') userId: string) {
    return this.usersService.unfollow(req.user.sub, userId);
  }

  @Get(':userId/followers')
  async getFollowers(@Param('userId') userId: string) {
    return this.usersService.getFollowers(userId);
  }

  @Get(':userId/following')
  async getFollowing(@Param('userId') userId: string) {
    return this.usersService.getFollowing(userId);
  }
}
