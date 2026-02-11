import { Module } from '@nestjs/common';
import { MedicinesController } from './controller/medicines.controller';
import { MedicinesService } from './service/medicines.service';
import { MedicineSeedService } from '../database/medicine.seed.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Medicine } from './entity/medicine.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Medicine])],
  controllers: [MedicinesController],
  providers: [MedicinesService, MedicineSeedService],
})
export class MedicinesModule {}
