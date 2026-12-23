import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class FindUserMembershipsDto {
  @Type(() => Number)
  @Min(1)
  @IsInt()
  page: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number;

  @Type(() => String)
  userId: string;
}
