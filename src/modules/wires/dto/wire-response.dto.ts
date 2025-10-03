import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Wire } from '@prisma/client';

export class WireResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  fromDestination: string;

  @ApiProperty()
  toDestination: string;

  @ApiPropertyOptional()
  wireCodeId?: number;

  @ApiPropertyOptional()
  colorId?: number;

  @ApiPropertyOptional()
  ioTypeId?: string;

  @ApiPropertyOptional()
  sub?: number;

  @ApiPropertyOptional()
  word?: number;

  @ApiPropertyOptional()
  bits?: number;

  @ApiPropertyOptional()
  power?: string;

  @ApiPropertyOptional()
  origin?: string;

  @ApiPropertyOptional()
  wireNumber?: string;

  @ApiPropertyOptional()
  hwModelsId?: number;

  @ApiPropertyOptional()
  remarks?: string;

  @ApiPropertyOptional()
  noteCode?: string;

  @ApiPropertyOptional()
  changeNumber?: string;

  @ApiPropertyOptional()
  changeDate?: Date;

  @ApiPropertyOptional()
  hwAddress?: string;

  @ApiPropertyOptional()
  coord?: string;

  @ApiPropertyOptional()
  decommissioned?: string;

  @ApiPropertyOptional()
  ped?: string;

  @ApiPropertyOptional()
  network?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  static fromEntity(wire: Wire): WireResponseDto {
    return {
      id: wire.id.toString(),
      fromDestination: wire.fromDestination,
      toDestination: wire.toDestination,
      wireCodeId: wire.wireCodeId ?? undefined,
      colorId: wire.colorId ?? undefined,
      ioTypeId: wire.ioTypeId ?? undefined,
      sub: wire.sub ?? undefined,
      word: wire.word ?? undefined,
      bits: wire.bits ?? undefined,
      power: wire.power ?? undefined,
      origin: wire.origin ?? undefined,
      wireNumber: wire.wireNumber ?? undefined,
      hwModelsId: wire.hwModelsId ?? undefined,
      remarks: wire.remarks ?? undefined,
      noteCode: wire.noteCode ?? undefined,
      changeNumber: wire.changeNumber ?? undefined,
      changeDate: wire.changeDate ?? undefined,
      hwAddress: wire.hwAddress ?? undefined,
      coord: wire.coord ?? undefined,
      decommissioned: wire.decommissioned ?? undefined,
      ped: wire.ped ?? undefined,
      network: wire.network ?? undefined,
      createdAt: wire.createdAt || new Date(),
      updatedAt: wire.updatedAt || new Date(),
    };
  }
}
