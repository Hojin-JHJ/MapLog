import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Gender, MarkerColor } from '../user.entity';

export class SignupDto {
  @IsString()
  @MinLength(6, {
    message: '올바른 이메일 형식이 아닙니다.',
  })
  @MaxLength(50, {
    message: '올바른 이메일 형식이 아닙니다.',
  })
  @Matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
    message: '올바른 이메일 형식이 아닙니다.',
  })
  email: string;

  @IsString()
  @MinLength(8, {
    message: '이메일 또는 비밀번호가 일치하지 않습니다.',
  })
  @MaxLength(20)
  @Matches(/^[a-zA-z0-9]*$/, {
    message: '비밀번호가 영어 또는 숫자 조합이 아닙니다.',
  })
  password: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  nickname?: string;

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
