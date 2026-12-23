import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Organisation } from '../../organisations/entities/organisation.entity';

export enum MembershipRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  MEMBER = 'member',
}

@Entity('organisation_memberships')
@Unique('UQ_membership_user_organisation', ['user', 'organisation'])
export class OrganisationMembership {
  @PrimaryColumn('uuid', {
    default: () => 'gen_random_uuid()',
  })
  id!: string;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @ManyToOne(() => Organisation, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'organisation_id' })
  organisation!: Organisation;

  @Column({
    type: 'varchar',
    length: 20,
    default: MembershipRole.MEMBER,
  })
  role!: MembershipRole;

  @CreateDateColumn({
    type: 'timestamptz',
    name: 'created_at',
  })
  createdAt!: Date;
}
