import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CatsController } from './cats.controller';
import { ProfilesController } from './profiles/profiles.controller';
import { AppService } from './app.service';
import { ProfilesModule } from './profiles/profiles.module';
import { ProfilesService } from './profiles/profiles.service';

@Module({
  imports: [ProfilesModule],
  controllers: [AppController, CatsController, ProfilesController],
  providers: [AppService, ProfilesService],
})
export class AppModule {}
