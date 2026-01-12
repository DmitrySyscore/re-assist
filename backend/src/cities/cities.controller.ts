import { Controller, Get } from '@nestjs/common';
import { GERMAN_CITIES } from '../data/cities';

@Controller('api')
export class CitiesController {
  @Get('cities')
  getCities(): string[] {
    return GERMAN_CITIES;
  }
}
