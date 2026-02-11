import { IsNumber, IsNotEmpty, Min, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateMedecineDto {
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsNotEmpty({ message: 'Price is required' })
  @IsNumber({}, { message: 'Price must be a number' })
  @Type(() => Number)
  @IsPositive({ message: 'Price must be greater than zero' })
  price: number;

  @IsNotEmpty({ message: 'Stock is required' })
  @IsNumber({}, { message: 'Stock must be a number' })
  @Type(() => Number)
  @Min(0, { message: 'The value must be greater than or equal to 0.' })
  stock: number;
}
