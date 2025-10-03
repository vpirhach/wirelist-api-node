import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Wire } from '@prisma/client';
import { PaginatedResponseDto } from '../../common/dto/pagination.dto';
import { GetWiresDto } from './dto/get-wires.dto';

@Injectable()
export class WiresService {
  constructor(private prisma: PrismaService) {}

  async findAll(dto: GetWiresDto): Promise<PaginatedResponseDto<Wire>> {
    const { page = 0, size = 30, unit, panel } = dto;
    const skip = page * size;

    // Build where clause based on filters
    const where: any = {};

    if (unit) {
      where.OR = [
        { fromDestination: { startsWith: unit, mode: 'insensitive' } },
        { toDestination: { startsWith: unit, mode: 'insensitive' } },
      ];
    }

    if (panel) {
      const panelCondition = { contains: panel, mode: 'insensitive' };
      if (where.OR) {
        // Combine with existing OR condition
        where.AND = [
          { OR: where.OR },
          {
            OR: [{ fromDestination: panelCondition }, { toDestination: panelCondition }],
          },
        ];
        delete where.OR;
      } else {
        where.OR = [{ fromDestination: panelCondition }, { toDestination: panelCondition }];
      }
    }

    // Execute query with pagination
    const [wires, total] = await Promise.all([
      this.prisma.wire.findMany({
        where,
        skip,
        take: size,
        orderBy: [{ fromDestination: 'asc' }, { toDestination: 'asc' }, { id: 'asc' }],
      }),
      this.prisma.wire.count({ where }),
    ]);

    return new PaginatedResponseDto(wires, total, page, size);
  }

  async findOne(id: bigint): Promise<Wire | null> {
    return this.prisma.wire.findUnique({
      where: { id },
    });
  }

  async getSummary(): Promise<{
    total: number;
    byUnit: Record<string, number>;
  }> {
    const total = await this.prisma.wire.count();

    // Get all wires to calculate unit summary
    const wires = await this.prisma.wire.findMany({
      select: {
        fromDestination: true,
        toDestination: true,
      },
    });

    const byUnit: Record<string, number> = {};

    wires.forEach((wire) => {
      // Extract unit code (first part before '-')
      const fromUnit = wire.fromDestination.split('-')[0];
      const toUnit = wire.toDestination.split('-')[0];

      byUnit[fromUnit] = (byUnit[fromUnit] || 0) + 1;
      if (fromUnit !== toUnit) {
        byUnit[toUnit] = (byUnit[toUnit] || 0) + 1;
      }
    });

    return { total, byUnit };
  }
}
