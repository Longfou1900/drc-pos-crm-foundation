import { ArrayMaxSize, IsArray, IsDateString, IsIn, IsInt, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from 'class-validator';

export class CreateRoleDto {
  @IsString() @MaxLength(50) name: string;
  @IsInt() @Min(1) @Max(99) rank: number; // 100 is reserved for SUPER_ADMIN
}
export class SetPermissionsDto {
  @IsArray() @ArrayMaxSize(200) @IsString({ each: true }) codes: string[];
}
export class AssignRoleDto {
  @IsUUID() roleId: string;
  @IsOptional() @IsDateString() expiresAt?: string;
}
export class CreateAccessRequestDto {
  @IsUUID() roleId: string;
  @IsOptional() @IsString() @MaxLength(500) justification?: string;
}
export class DecisionDto {
  @IsIn(['APPROVED', 'REJECTED']) decision: 'APPROVED' | 'REJECTED';
  @IsOptional() @IsString() @MaxLength(500) note?: string;
  @IsOptional() @IsDateString() expiresAt?: string;
}
export class UserStatusDto {
  @IsIn(['SUSPENDED', 'BANNED', 'DEACTIVATED', 'ACTIVE']) status: 'SUSPENDED' | 'BANNED' | 'DEACTIVATED' | 'ACTIVE';
  @IsOptional() @IsDateString() suspendedUntil?: string;
  @IsString() @MaxLength(500) reason: string;
}
