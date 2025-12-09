import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CalculateController } from './calculate.controller.js';
import { CalculateService } from './calculate.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([])],
  providers: [CalculateService],
  controllers: [CalculateController],
  exports: [],
})
export class CalculateModule {}
