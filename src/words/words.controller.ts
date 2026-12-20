import { Body, Controller, Param, Patch, Post, Get, Query } from '@nestjs/common';
import { CreateWordDto } from './dto/create-word.dto.js';
import { UpdateWordDto } from './dto/update-word.dto.js';
import { WordResponseDto } from './dto/word-response.dto.js';
import { FindWordsQueryDto } from './dto/find-words-query.dto.js';
import { WordsService } from './words.service.js';
import {
    ApiOperation,
    ApiResponse,
    ApiCreatedResponse
} from '@nestjs/swagger'
import { ApiQuery } from '@nestjs/swagger';

@Controller({
    path: 'words',
    version: '1',
})
export class WordsController {

    constructor(private readonly wordsService: WordsService) { }

    @Post()
    @ApiOperation({
        summary: 'Crear una palabra',
        description: 'Registra una palabra en el catálogo de Hangman API.'
    })
    @ApiCreatedResponse({
        description: 'Palabra recibida correctamente.',
        type: WordResponseDto
    })
    @ApiResponse({
        status: 400,
        description: 'Los datos enviados no cumplen las validaciones.'
    })
    create(@Body() dto: CreateWordDto): WordResponseDto {
        return {
            id: 15,
            originalValue: dto.originalValue,
            value: dto.originalValue.toLowerCase().replaceAll(' ', ''),
            languageCode: dto.languageCode,
            categoryId: dto.categoryId,
        };
    }

    @Get()
    @ApiOperation({
        summary: 'Consultar palabras',
        description: 'Permite consultar el catálogo de palabras mediante filtros, ordenamiento y paginación.'
    })
    @ApiResponse({
        status: 200,
        description: 'Listado de palabras obtenido correctamente.',
    })
    @ApiResponse({
        status: 400,
        description: 'Los parámetros de consulta no son válidos.',
    })
    @ApiQuery({
        name: 'page',
        required: false,
        type: Number,
        example: 1,
        description: 'Número de página.',
    })
    @ApiQuery({
        name: 'limit',
        required: false,
        type: Number,
        example: 5,
        description: 'Cantidad de palabras por página. Máximo 50.',
    })
    @ApiQuery({
        name: 'languageCode',
        required: false,
        enum: ['es', 'en'],
        example: 'es',
        description: 'Filtrar palabras por idioma.',
    })
    @ApiQuery({
        name: 'categoryId',
        required: false,
        type: Number,
        example: 2,
        description: 'Filtrar palabras por categoría.',
    })
    @ApiQuery({
        name: 'order',
        required: false,
        enum: ['originalValue', 'value'],
        description: 'Campo utilizado para ordenar.',
    })
    @ApiQuery({
        name: 'direction',
        required: false,
        enum: ['asc', 'desc'],
        description: 'Dirección del ordenamiento.',
    })
    findAll(@Query() query: FindWordsQueryDto) {
        return this.wordsService.findAll(query);
    }

    @Patch(':id')
    @ApiOperation({
        summary: 'Actualizar una palabra',
        description: 'Permite actualizar parcialmente los datos de una palabra.',
    })
    @ApiResponse({
        status: 200,
        description: 'DTO de actualización recibida correctamente.',
    })
    @ApiResponse({
        status: 400,
        description: 'Los datos enviados no cumplen las validaciones.',
    })
    @ApiResponse({
        status: 404,
        description: 'La palabra solicitada no existe.',
    })
    update(
        @Param('id') id: string,
        @Body() dto: UpdateWordDto,
    ) {
        return {
            message: 'DTO de actualización recibido correctamente.',
            id,
            data: dto,
        };
    }
}
