import { IsString, IsNumber } from 'class-validator';

export class StudentDTO {
  @IsString()
  readonly name: string;

  @IsNumber()
  readonly age: number;

  @IsString()
  readonly city: string;
}
