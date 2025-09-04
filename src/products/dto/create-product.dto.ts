import { ApiProperty } from '@nestjs/swagger'
import {IsString, MinLength, IsNumber, IsPositive, IsOptional, IsInt, IsArray, IsIn} from 'class-validator'

export class CreateProductDto {
    @IsString()
    @MinLength(1)
    @ApiProperty({
        description: 'Product Title (unique)',
        nullable: false
    })
    title: string

    @IsNumber()
    @IsPositive()
    @IsOptional()
    @ApiProperty()
    price?: number

    @IsString()
    @IsOptional()
    @ApiProperty()
    description?: string

    @IsString()
    @IsOptional()
    @ApiProperty()
    slug?: string

    @IsInt()
    @IsPositive()
    @IsOptional()
    @ApiProperty()
    stock?: number

    @IsString({each:true})
    @IsArray()
    @ApiProperty()
    sizes: string[]

    @IsIn(['men', 'woman', 'kid', 'unisex'])
    @ApiProperty()
    gender: string

    @IsString({each:true})
    @IsArray()
    @IsOptional()
    @ApiProperty()
    tags: string[]

    @IsString({each:true})
    @IsArray()
    @IsOptional()
    @ApiProperty()
    images?: string[]

}
