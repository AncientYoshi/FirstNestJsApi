import { IsString, IsNumber, Length } from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @Length(3, 100)
  name?: string;
  @IsNumber()
  age?: number;
  @IsString()
  @Length(2, 100)
  location?: string;
}
