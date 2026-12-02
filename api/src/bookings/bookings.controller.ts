import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RolesGuard } from "../auth/roles.guard";
import { Roles } from "../auth/roles.decorator";
import { BookingsService } from "./bookings.service";
import { CreateBookingDto } from "./dto/create-booking.dto";

@Controller("bookings")
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private service: BookingsService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateBookingDto) {
    return this.service.create(req.user.id, dto);
  }

  @Get("mine")
  mine(@Req() req) {
    return this.service.findByUser(req.user.id);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles("LIBRARIAN")
  findAll() {
    return this.service.findAll();
  }
}