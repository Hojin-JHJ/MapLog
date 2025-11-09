import { IsNumber, Max, Min } from 'class-validator';

export class CreateTctiDto {
  @IsNumber()
  @Min(0)
  @Max(100)
  indoor: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  solo: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  plan: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  exploration: number;
}
