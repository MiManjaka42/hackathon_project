import { IsString, IsEnum, IsUUID } from 'class-validator';
import { UserAction } from '../preference.entity';

export class CreatePreferenceDto {
  @IsUUID()
  userId: string;

  @IsUUID()
  dishId: string;

  @IsEnum(UserAction)
  action: UserAction;
}
