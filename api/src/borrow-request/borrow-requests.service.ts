import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { BorrowStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBorrowRequestDto } from "./dto/create-borrow-request.dto";
import { UpdateBorrowStatusDto } from "./dto/update-borrow-status.dto";
import { calculateFine } from "./fine-calculator";

const FINE_RATE_PER_DAY = 0.5;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const dueDate = new Date(dto.dueDate);
    const created = await this.prisma.$transaction(
      dto.bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: { userId, bookId, dueDate, status: BorrowStatus.PENDING },
        }),
      ),
    );
    return { count: created.length, requests: created };
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { user: true, book: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findByUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowStatusDto) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException("Borrow request not found");

    let fineAmount = existing.fineAmount;
    let returnDate = existing.returnDate;

    if (dto.status === BorrowStatus.RETURNED) {
      if (!dto.returnDate) {
        throw new BadRequestException("returnDate required when status=RETURNED");
      }
      returnDate = new Date(dto.returnDate);
      fineAmount = calculateFine(existing.dueDate, returnDate, FINE_RATE_PER_DAY);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status: dto.status, returnDate, fineAmount },
    });
  }
}