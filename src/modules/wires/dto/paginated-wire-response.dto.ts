import { ApiProperty } from '@nestjs/swagger';
import { Wire } from '@prisma/client';
import { WireResponseDto } from './wire-response.dto';
import { PaginatedResponseDto, PageResponseDto } from '../../../common/dto/pagination.dto';

/**
 * Paginated Wire Response DTO
 * Extends PageResponseDto with Wire-specific typing for Swagger documentation
 */
export class PaginatedWireResponseDto extends PageResponseDto<WireResponseDto> {
  @ApiProperty({ type: [WireResponseDto], description: 'Array of wires in this page' })
  declare content: WireResponseDto[];

  /**
   * Create from service response with automatic mapping
   */
  static fromPaginatedResponse(result: PaginatedResponseDto<Wire>): PaginatedWireResponseDto {
    return PageResponseDto.from(result, WireResponseDto.fromEntity) as PaginatedWireResponseDto;
  }
}
