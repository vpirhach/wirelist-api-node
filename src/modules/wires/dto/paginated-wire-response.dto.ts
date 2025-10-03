import { ApiProperty } from '@nestjs/swagger';
import { WireResponseDto } from './wire-response.dto';

export class PaginatedWireResponseDto {
  @ApiProperty({ type: [WireResponseDto] })
  content: WireResponseDto[];

  @ApiProperty()
  totalElements: number;

  @ApiProperty()
  totalPages: number;

  @ApiProperty()
  number: number;

  @ApiProperty()
  size: number;

  @ApiProperty()
  first: boolean;

  @ApiProperty()
  last: boolean;

  @ApiProperty()
  numberOfElements: number;
}
