import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
  Headers,
  RawBodyRequest,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('subscribe')
  @UseGuards(JwtAuthGuard)
  async createSubscription(
    @Req() req,
    @Body() subscriptionDto: { creatorId: string; tier: string },
  ) {
    return this.paymentService.createSubscription(
      req.user.sub,
      subscriptionDto.creatorId,
      subscriptionDto.tier,
    );
  }

  @Post('gift')
  @UseGuards(JwtAuthGuard)
  async sendGift(@Req() req, @Body() giftDto: any) {
    return this.paymentService.sendGift(req.user.sub, giftDto.creatorId, giftDto);
  }

  @Get('earnings/:creatorId')
  @UseGuards(JwtAuthGuard)
  async getEarnings(
    @Param('creatorId') creatorId: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.paymentService.getCreatorEarnings(
      creatorId,
      startDate ? new Date(startDate) : undefined,
      endDate ? new Date(endDate) : undefined,
    );
  }

  @Post('webhook/stripe')
  async handleStripeWebhook(
    @Headers('stripe-signature') signature: string,
    @Req() req: RawBodyRequest<Request>,
  ) {
    return this.paymentService.processStripeWebhook(signature, req.body);
  }
}
