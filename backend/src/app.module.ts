import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SearchModule } from './search/search.module';
import { CitiesModule } from './cities/cities.module';

@Module({
  imports: [SearchModule, CitiesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
