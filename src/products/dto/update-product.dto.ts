//simport { PartialType } from '@nestjs/mapped-types';
import { PartialType } from '@nestjs/swagger'; //Este paquete nos sirve para que aparezca la documentacion
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
