import { ConflictException, Injectable, BadRequestException } from "@nestjs/common";
import { BookingStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBookingDto } from "./dto/create-booking.dto";

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const start = new Date(dto.startTime);
    const end = new Date(dto.endTime);
    const day = new Date(dto.date);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || Number.isNaN(day.getTime())) {
      throw new BadRequestException("Invalid booking date or time");
    }
    if (start >= end) {
      throw new BadRequestException("endTime must be after startTime");
    }

    const space = await this.prisma.space.findUnique({ where: { id: dto.spaceId } });
    if (!space) {
      throw new BadRequestException("Space not found");
    }

    const dayStart = new Date(day); dayStart.setUTCHours(0, 0, 0, 0);
    const dayEnd = new Date(day); dayEnd.setUTCHours(23, 59, 59, 999);

    // ✅ Server-side conflict check — Prisma findFirst BEFORE creating
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: { gte: dayStart, lte: dayEnd },
        status: { not: BookingStatus.CANCELLED },
        AND: [
          { startTime: { lt: end } },
          { endTime: { gt: start } },
        ],
      },
    });

    if (conflict) {
      throw new ConflictException(
        "That space is already booked for the requested time slot",
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: day,
        startTime: start,
        endTime: end,
        status: BookingStatus.CONFIRMED,
      },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { user: true, space: true },
      orderBy: { date: "desc" },
    });
  }

  findByUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { space: true },
      orderBy: { date: "desc" },
    });
  }
}