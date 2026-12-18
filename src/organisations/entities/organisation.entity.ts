import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('organisations')
export class Organisation {
  @PrimaryColumn('uuid', {
    default: () => 'gen_random_uuid()',
  })
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt!: Date;

  @Column({
    type: 'timestamptz',
    nullable: true,
    name: 'deletion_requested_at',
  })
  deletionRequestedAt!: Date | null;

  @Column({
    type: 'timestamptz',
    nullable: true,
    name: 'scheduled_deletion_at',
  })
  scheduledDeletionAt!: Date | null;

  @Column({ type: 'timestamptz', nullable: true, name: 'deleted_at' })
  deletedAt!: Date | null;
}
