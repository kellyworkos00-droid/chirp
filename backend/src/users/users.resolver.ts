import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Resolver('User')
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query()
  async user(@Args('id') id: string) {
    return this.usersService.findById(id);
  }

  @Query()
  async users(@Args('skip') skip?: number, @Args('take') take?: number) {
    return this.usersService.findAll(skip, take);
  }

  @Mutation()
  @UseGuards(JwtAuthGuard)
  async followUser(
    @Args('followerId') followerId: string,
    @Args('followingId') followingId: string,
  ) {
    return this.usersService.follow(followerId, followingId);
  }
}
