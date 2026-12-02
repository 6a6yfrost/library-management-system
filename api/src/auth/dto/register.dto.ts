import { IsEmail, IsIn, IsString, MinLength, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(3)
  name: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsIn(['PATRON', 'LIBRARIAN'])
  role?: 'PATRON' | 'LIBRARIAN';
}