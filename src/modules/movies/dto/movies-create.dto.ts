import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class MovieCreateDto {
  @Field()
  @IsNotEmpty()
  @IsString()
  title: string;

  @Field()
  @IsNotEmpty()
  @IsNumber()
  publishing_year: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  poster?: string;
}
