import { Injectable } from '@nestjs/common';
import { FindWordsQueryDto } from './dto/find-words-query.dto.js';

export interface Word {
  id: number;
  originalValue: string;
  value: string;
  languageCode: 'es' | 'en';
  categoryId: number;
}

export interface PaginateWords {
    data: Word[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

@Injectable()
export class WordsService {
    private readonly words: Word[] = [
    {
        id: 1,
        originalValue: 'Colombia',
        value: 'COLOMBIA',
        languageCode: 'es',
        categoryId: 1,
    },
    {
        id: 2,
        originalValue: 'Argentina',
        value: 'ARGENTINA',
        languageCode: 'es',
        categoryId: 1,
    },
    {
        id: 3,
        originalValue: 'Germany',
        value: 'GERMANY',
        languageCode: 'en',
        categoryId: 1,
    },
    {
        id: 4,
        originalValue: 'Japan',
        value: 'JAPAN',
        languageCode: 'en',
        categoryId: 1,
    },
    
    {
        id: 5,
        originalValue: 'Perro',
        value: 'PERRO',
        languageCode: 'es',
        categoryId: 2,
    },
    {
        id: 6,
        originalValue: 'Mariposa',
        value: 'MARIPOSA',
        languageCode: 'es',
        categoryId: 2,
    },
    {
        id: 7,
        originalValue: 'Elephant',
        value: 'ELEPHANT',
        languageCode: 'en',
        categoryId: 2,
    },
    {
        id: 8,
        originalValue: 'Dolphin',
        value: 'DOLPHIN',
        languageCode: 'en',
        categoryId: 2,
    },
    
    {
        id: 9,
        originalValue: 'JavaScript',
        value: 'JAVASCRIPT',
        languageCode: 'es',
        categoryId: 3,
    },
    {
        id: 10,
        originalValue: 'Python',
        value: 'PYTHON',
        languageCode: 'es',
        categoryId: 3,
    },
    {
        id: 11,
        originalValue: 'TypeScript',
        value: 'TYPESCRIPT',
        languageCode: 'en',
        categoryId: 3,
    },
    {
        id: 12,
        originalValue: 'Kotlin',
        value: 'KOTLIN',
        languageCode: 'en',
        categoryId: 3,
    },
    
    {
        id: 13,
        originalValue: 'Fútbol',
        value: 'FUTBOL',
        languageCode: 'es',
        categoryId: 4,
    },
    {
        id: 14,
        originalValue: 'Natación',
        value: 'NATACION',
        languageCode: 'es',
        categoryId: 4,
    },
    {
        id: 15,
        originalValue: 'Basketball',
        value: 'BASKETBALL',
        languageCode: 'en',
        categoryId: 4,
    },
    {
        id: 16,
        originalValue: 'Volleyball',
        value: 'VOLLEYBALL',
        languageCode: 'en',
        categoryId: 4,
    },
    ];

    findAll(query: FindWordsQueryDto): PaginateWords {
        let results = [...this.words];

        // Filtrado por idioma y categoría
        if (query.languageCode) {
            results = results.filter(word => word.languageCode === query.languageCode);
        }

        if (query.categoryId) {
            results = results.filter(word => word.categoryId === query.categoryId);
        }

        // Ordenamiento asc y desc
        if (query.order) {
            results.sort((a, b) => {
                const comparison = a [query.order!].localeCompare(b[query.order!]);    // el operador ! le dice a TypeScript que query.order no es undefined dentro de esta condición.
                return query.direction === 'desc' ? -comparison : comparison;    //localeCompare para comparar cadenas de texto
            });
        }

        // Paginación
        const total = results.length;
        const start = (query.page - 1) * query.limit;
        const data = results.slice(start, start + query.limit);
        return {
            data,
            meta: {
                total,
                page: query.page,
                limit: query.limit,
                totalPages: Math.ceil(total / query.limit),
            },
        };
    }
}
