import { IsArray, IsEmail, IsOptional, IsString } from 'class-validator';

export class InviteMembersDto {
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    @IsEmail({}, { each: true })
    emails?: string[];
}
