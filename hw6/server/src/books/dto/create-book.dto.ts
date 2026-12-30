import { Transform } from 'class-transformer';
import { IsString, MinLength } from 'class-validator';

export class CreateBookDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Поле title должно быть строкой' })
  @MinLength(1, { message: 'Название книги не может быть пустым' })
  title!: string;
}
