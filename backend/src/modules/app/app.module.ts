import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { HealthModule } from '../health/health.module';

@Module({
  imports: [
    // Global config module so every feature module can access env without
    // re-importing (reduces wiring and avoids circular imports).
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
    }),
    HealthModule,
  ],
})
export class AppModule {}
