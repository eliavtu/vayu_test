import { IsInt, IsEnum, Min, Max, ArrayMaxSize, ArrayMinSize, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UserStatus } from '../user.entity';

export class UserStatusUpdateItem {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  userId!: number;

  @IsEnum(UserStatus)
  status!: UserStatus;
}

export class UpdateUsersStatusDto {
  @ArrayMinSize(1)
  @ArrayMaxSize(500)
  @ValidateNested({ each: true })
  @Type(() => UserStatusUpdateItem)
  updates!: UserStatusUpdateItem[];
}
