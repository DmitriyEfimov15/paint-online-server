import { Module } from '@nestjs/common';
import { PaintModule } from './paint/paint.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    PaintModule,
    ConfigModule.forRoot({ envFilePath: '.env.development.local' }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
