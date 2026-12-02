import { IsArray, IsInt, IsISO8601 } from "class-validator";

export class CreateBorrowRequestDto {
  @IsArray()
  @IsInt({ each: true })
  bookIds: number[];

  @IsISO8601()
  dueDate: string;
}