import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOrganisationMemberships1797685418181 implements MigrationInterface {
  name = 'CreateOrganisationMemberships1797685418181';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        CREATE TABLE "organisation_memberships" (
            "id" uuid NOT NULL DEFAULT gen_random_uuid(), 
            "role" character varying(20) NOT NULL DEFAULT 'member', 
            "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), 
            "user_id" uuid NOT NULL, 
            "organisation_id" uuid NOT NULL, 
            CONSTRAINT "UQ_membership_user_organisation" UNIQUE ("user_id", "organisation_id"), 
            CONSTRAINT "PK_85987e3af9e0c0198354087c331" PRIMARY KEY ("id"))
        `);
    await queryRunner.query(
      `ALTER TABLE "organisation_memberships" ADD CONSTRAINT "FK_72bdc2e7ec09a8e892fd96420b2" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "organisation_memberships" ADD CONSTRAINT "FK_9635442addd2ae591c3d2c01b13" FOREIGN KEY ("organisation_id") REFERENCES "organisations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organisation_memberships" DROP CONSTRAINT "FK_9635442addd2ae591c3d2c01b13"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organisation_memberships" DROP CONSTRAINT "FK_72bdc2e7ec09a8e892fd96420b2"`,
    );
    await queryRunner.query(`DROP TABLE "organisation_memberships"`);
  }
}
