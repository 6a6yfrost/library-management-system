import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RolesGuard } from "../auth/roles.guard";
import { Roles } from "../auth/roles.decorator";
import { BorrowRequestsService } from "./borrow-requests.service";

@Controller("bookings")
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Post()
  create(@Req() req, @Body() dto: any) {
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