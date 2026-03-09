import { IsBoolean, IsInt, Min, IsString, IsOptional } from 'class-validator';

export class UpdateProgressDto {
  @IsBoolean()
  @IsOptional()
  completed?: boolean;

  @IsInt()
  @Min(0)
  watchedSeconds: number;
}

export class CreateCommentDto {
  @IsString()
  content: string;
}

export class UpdateCommentDto {
  @IsString()
  content: string;
}
