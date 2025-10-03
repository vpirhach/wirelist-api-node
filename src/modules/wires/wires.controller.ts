import { Controller, Get, Query, UseGuards, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { WiresService } from './wires.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { GetWiresDto } from './dto/get-wires.dto';
import { WireResponseDto } from './dto/wire-response.dto';
import { PaginatedWireResponseDto } from './dto/paginated-wire-response.dto';

@ApiTags('Wires')
@Controller('wires')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class WiresController {
  constructor(private readonly wiresService: WiresService) {}

  @Get()
  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.VIEWER)
  @ApiOperation({
    summary: 'Get all wires',
    description:
      'Retrieves a paginated list of all wires with optional filtering by unit and panel',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (0-based)' })
  @ApiQuery({
    name: 'size',
    required: false,
    type: Number,
    description: 'Number of items per page',
  })
  @ApiQuery({ name: 'unit', required: false, type: String, description: 'Filter by unit code' })
  @ApiQuery({
    name: 'panel',
    required: false,
    type: String,
    description: 'Filter by panel code',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved wires',
    type: PaginatedWireResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll(@Query() query: GetWiresDto): Promise<PaginatedWireResponseDto> {
    const result = await this.wiresService.findAll(query);

    return {
      content: result.data.map((wire) => WireResponseDto.fromEntity(wire)),
      totalElements: result.total,
      totalPages: result.totalPages,
      number: result.page,
      size: result.size,
      first: result.page === 0,
      last: result.page === result.totalPages - 1,
      numberOfElements: result.data.length,
    };
  }

  @Get('summary')
  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.VIEWER)
  @ApiOperation({
    summary: 'Get wires summary',
    description: 'Get total count and breakdown by unit',
  })
  @ApiResponse({ status: 200, description: 'Successfully retrieved summary' })
  async getSummary() {
    return this.wiresService.getSummary();
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.USER, UserRole.VIEWER)
  @ApiOperation({ summary: 'Get wire by ID', description: 'Retrieve a single wire by ID' })
  @ApiResponse({ status: 200, description: 'Wire found', type: WireResponseDto })
  @ApiResponse({ status: 404, description: 'Wire not found' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<WireResponseDto> {
    const wire = await this.wiresService.findOne(BigInt(id));
    if (!wire) {
      throw new Error('Wire not found');
    }
    return WireResponseDto.fromEntity(wire);
  }
}
