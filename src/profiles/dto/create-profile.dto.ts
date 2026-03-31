import { IsString, IsNumber, Length } from 'class-validator';

export class CreateProfileDto {
  @IsString()
  @Length(3, 100)
  name: string;
  @IsNumber()
  age: number;
  @IsString()
  location: string;
}
