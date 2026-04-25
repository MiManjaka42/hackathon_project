import { IsString, IsEnum, IsOptional, MaxLength } from 'class-validator';
import { BudgetLevel } from '../user.entity';

export class CreateUserDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsEnum(BudgetLevel)
  @IsOptional()
  budget?: BudgetLevel;
}
