import { ApiPropertyOptional } from '@nestjs/swagger';
import { PropertyStatus } from '@prisma/client';
import { Transform, Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreatePropertyDto {
  @IsString() title: string;
  @IsString() address: string;
  @IsString() city: string;
  @IsOptional() @IsString() province?: string;
  @IsOptional() @IsString() postalCode?: string;
  @IsNumber() price: number;
  @IsOptional() @IsNumber() bedrooms?: number;
  @IsOptional() @IsNumber() bathrooms?: number;
  @IsOptional() @IsNumber() livingArea?: number;
  @IsOptional() @IsNumber() lotSize?: number;
  @IsOptional() @IsNumber() latitude?: number;
  @IsOptional() @IsNumber() longitude?: number;
  @IsOptional() @IsEnum(PropertyStatus) status?: PropertyStatus;
  @IsOptional() @IsString() imageUrl?: string;
  @IsOptional() @IsString() description?: string;
}

export class UpdatePropertyDto extends CreatePropertyDto {}

export class PropertyQueryDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional() @Type(() => Number) @Min(1) page?: number = 1;

  @ApiPropertyOptional({ example: 10 })
  @IsOptional() @Type(() => Number) @Min(1) pageSize?: number = 10;

  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() search?: string;
  @IsOptional() @IsEnum(PropertyStatus) status?: PropertyStatus;
  @IsOptional() @Type(() => Number) minPrice?: number;
  @IsOptional() @Type(() => Number) maxPrice?: number;
  @IsOptional() @Type(() => Number) beds?: number;
  @IsOptional() @Type(() => Number) baths?: number;
  @IsOptional() @IsString() sort?: 'newest' | 'oldest' | 'priceAsc' | 'priceDesc';
}

export class BoundsQueryDto {
  @Transform(({ value }) => Number(value)) north: number;
  @Transform(({ value }) => Number(value)) south: number;
  @Transform(({ value }) => Number(value)) east: number;
  @Transform(({ value }) => Number(value)) west: number;
  @IsOptional() @Type(() => Number) zoom?: number;
}
