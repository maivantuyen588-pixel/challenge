import { Transform } from 'class-transformer'
import { IsNotEmpty, IsString, IsInt, IsOptional, IsIn, Min } from 'class-validator'


export enum ProductCategory {
  SHIRT = 'shirt',
  PANTS = 'pants',
}

export class DTOCreateProduct {
  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsNotEmpty()
  @IsString()
  name: string

  @IsIn(Object.values(ProductCategory), {
    message: `Category must be one of the following values: ${Object.values(ProductCategory).join(', ')}`,
  })
  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsNotEmpty()
  @IsString()
  category: string

  @Transform(({ value }) => Number(value), { toClassOnly: true })
  @IsNotEmpty()
  @IsInt()
  price: number

  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsString()
  @IsOptional()
  description: string

}

export class DTOAllProduct {

  @Transform(({ value }) => Number(value), { toClassOnly: true })
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  page: number = 1

  @Transform(({ value }) => Number(value), { toClassOnly: true })
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  size: number = 10

  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsString()
  name: string

  @IsIn(Object.values(ProductCategory), {
    message: `Category must be one of the following values: ${Object.values(ProductCategory).join(', ')}`,
  })
  @IsOptional()
  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsString()
  category: string

  @IsIn(['asc', 'desc'], {
    message: `Sort can only be asc or desc`,
  })
  @IsString()
  @Transform(({ value }) => {
    if (!value) return String('asc')
    return String(value)
  }, { toClassOnly: true })
  sortPrice: string = 'asc'

}

export class DTOProductByID {
  @IsNotEmpty()
  @Transform(({ value }) => Number(value), { toClassOnly: true })
  @IsInt()
  id: number
}

export class DTOUpdateProduct {
  @Transform(({ value }) => Number(value), { toClassOnly: true })
  @IsInt({ message: 'id must be an integer' })
  @IsNotEmpty({ message: 'id is required' })
  id: number;

  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsString()
  @IsOptional()
  name: string

  @IsIn(Object.values(ProductCategory), {
    message: `Category must be one of the following values: ${Object.values(ProductCategory).join(', ')}`,
  })
  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsString()
  @IsOptional()
  category: string

  @Transform(({ value }) => Number(value), { toClassOnly: true })
  @IsNotEmpty()
  @IsInt()
  @IsOptional()
  price: number

  @Transform(({ value }) => String(value), { toClassOnly: true })
  @IsString()
  @IsOptional()
  description: string

}
