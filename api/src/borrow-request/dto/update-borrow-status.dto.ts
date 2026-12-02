import { IsEnum, IsOptional, IsISO8601 } from "class-validator";
import { BorrowStatus } from "@prisma/client";

export class UpdateBorrowStatusDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  @IsOptional()
  @IsISO8601()
  returnDate?: string;
}