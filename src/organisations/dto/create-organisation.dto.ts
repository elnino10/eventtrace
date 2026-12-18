import { IsDate, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateOrganisationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name!: string;
}
