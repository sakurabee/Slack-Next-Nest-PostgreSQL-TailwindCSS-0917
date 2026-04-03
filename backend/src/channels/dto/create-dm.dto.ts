import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

export class CreateDmDto {
  @Type(() => Number)
  @IsInt()
  peer_user_id!: number;

  @Type(() => Number)
  @IsInt()
  workspace_id!: number;
}
