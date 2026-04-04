import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsString()
  confirm!: string;

  // avatar comes as a file upload, not a body field — mark optional to avoid
  // "property should not exist" errors from forbidNonWhitelisted
  @IsOptional()
  @IsString()
  avatar?: string;
}
