import { Transform, Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateChannelDto {
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  @Matches(/^[a-z0-9_-]+$/, {
    message:
      'Channel name must contain only lowercase letters, numbers, hyphens, and underscores',
  })
  name!: string;

  @IsOptional()
  @Transform(({ obj, value }) => {
    if (typeof value !== 'undefined') return value;
    return (obj as any)?.is_private;
  })
  @IsBoolean()
  isPrivate?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  creator_id?: number;

  @Type(() => Number)
  @IsInt()
  workspace_id!: number;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @Type(() => Number)
  @IsInt({ each: true })
  members?: number[];
}
