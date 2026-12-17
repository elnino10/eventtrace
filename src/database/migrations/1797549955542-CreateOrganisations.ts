import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOrganisations1797549955542 implements MigrationInterface {
  name = 'CreateOrganisations1797549955542';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        CREATE TABLE "organisations" (
            "id" uuid NOT NULL DEFAULT gen_random_uuid(),
            "name" character varying(150) NOT NULL,
            "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
            "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
            "deletion_requested_at" TIMESTAMP WITH TIME ZONE,
            "scheduled_deletion_at" TIMESTAMP WITH TIME ZONE,
            "deleted_at" TIMESTAMP WITH TIME ZONE,
            CONSTRAINT "PK_7bf54cba378d5b2f1d4c10ef4df" PRIMARY KEY ("id")
        )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "organisations"`);
  }
}
