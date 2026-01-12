import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { SearchService } from './search.service';
import { SearchDto, SearchResponse } from './dto/search.dto';

@Controller('api')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post('search')
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async search(@Body() searchDto: SearchDto): Promise<SearchResponse> {
    return this.searchService.search(searchDto);
  }
}
