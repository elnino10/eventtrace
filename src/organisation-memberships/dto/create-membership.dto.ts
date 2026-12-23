import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { MembershipRole } from '../entities/organisation-memberships.entity';

export class CreateMembershipDto {
  @IsUUID()
  @IsNotEmpty()
  userId!: string;

  @IsUUID()
  @IsNotEmpty()
  organisationId!: string;

  @IsNotEmpty()
  role?: MembershipRole;
}
