import 'dotenv/config';
import { DataSource } from 'typeorm';
import { join } from 'path';

import { Organisation } from '../organisations/entities/organisation.entity';
import { User } from '../users/entities/user.entity';
import { OrganisationMembership } from '../organisation-memberships/entities/organisation-memberships.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  synchronize: false,
  migrationsRun: false,
  logging: false,
  // entities: [join(__dirname, '../**/*.entities/**/*.{ts,js}')],
  entities: [Organisation, User, OrganisationMembership],
  migrations: [join(__dirname, 'migrations/**/*.{ts,js}')],
  subscribers: [],
});
