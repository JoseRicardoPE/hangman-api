import { IsIn, IsInt, IsNotEmpty, IsString, Min, MinLength } from "class-validator";
import { Transform } from "class-transformer";

export class CreateWordDto {
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value,
    )
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    originalValue: string;

    @IsString()
    @IsIn(['es', 'en'])
    languageCode: string;

    @IsInt()
    @Min(1)
    categoryId: number;
}
