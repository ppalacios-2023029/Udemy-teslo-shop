import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import {IsOptional, IsPositive, Min} from 'class-validator'
export class PaginationDto {

    @IsOptional()
    @IsPositive()
    @ApiProperty({
        default: 10,
        description: 'How many row do you need'
    })
    @Type(() => Number)
    limit?: number

    @IsOptional()
    @Min(0)
    @Type(() => Number)
    @ApiProperty({
        default: 0,
        description: 'How many row do you want to skip'
    })
    offset?: number
}