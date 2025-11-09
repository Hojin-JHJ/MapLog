import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Gender } from '../user.entity';

export class EditProfileDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  nickname?: string;

  @IsOptional()
  @IsString()
  imageUri?: string;

  @IsOptional()
  @IsNumber()
  age?: number;

  @IsOptional()
  @IsEnum(Gender, { message: '성별은 남성 또는 여성이어야 합니다.' })
  gender?: Gender;

  @IsOptional()
  @IsString()
  address?: string;
}
