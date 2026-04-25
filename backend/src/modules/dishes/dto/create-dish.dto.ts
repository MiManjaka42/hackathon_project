import {
  IsString,
  IsEnum,
  IsOptional,
  IsArray,
  MaxLength,
} from 'class-validator';
import { MealCategory, PriceRange, PrepTime } from '../dish.entity';

export class CreateDishDto {
  @IsString()
  @MaxLength(150)
  name: string;

  @IsEnum(MealCategory)
  @IsOptional()
  category?: MealCategory;

  @IsString()
  @MaxLength(50)
  cuisine: string;

  @IsEnum(PriceRange)
  @IsOptional()
  price?: PriceRange;

  @IsEnum(PrepTime)
  @IsOptional()
  prepTime?: PrepTime;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsString()
  @IsOptional()
  description?: string;
}
