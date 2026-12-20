import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, Max, Min } from "class-validator";

export class FindWordsQueryDto {
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1, { message: 'La página mínima es 1' })
    page: number = 1;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1, { message: 'El límite mínimo es 1' })
    @Max(50, { message: 'El límite máximo es 50' })
    limit: number = 5;

    @IsOptional()
    @IsIn(['es', 'en'])
    languageCode?: 'es' | 'en';

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    categoryId?: number;

    @IsOptional()
    @IsIn(['originalValue', 'value'])
    order?: 'originalValue' | 'value';

    @IsOptional()
    @IsIn(['asc', 'desc'])
    direction?: 'asc' | 'desc';
}
