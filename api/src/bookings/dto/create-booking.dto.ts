import { IsInt, IsISO8601 } from "class-validator";

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsISO8601()
  date: string;

  @IsISO8601()
  startTime: string;

  @IsISO8601()
  endTime: string;
}