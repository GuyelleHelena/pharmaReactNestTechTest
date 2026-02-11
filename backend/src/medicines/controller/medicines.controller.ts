import { CreateMedecineDto } from '../dto/createMedicineDto';
import { UpdateMedecineDto } from '../dto/updateMedicineDto';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { MedicinesService } from '../service/medicines.service';

@Controller('medicines')
export class MedicinesController {
  constructor(private readonly medicinesService: MedicinesService) {}

  @Get()
  getAllMedicines() {
    return this.medicinesService.getAllMedicines();
  }

  @Post()
  createMedecine(@Body() createMedicineDto: CreateMedecineDto) {
    return this.medicinesService.createMedecine(createMedicineDto);
  }

  @Put(':id')
  updateMedecine(
    @Body() updateMedicineDto: UpdateMedecineDto,
    @Param('id') id: number,
  ) {
    return this.medicinesService.updateMedecine(id, updateMedicineDto);
  }

  @Delete(':id')
  deleteMedecine(@Param('id') id: number) {
    return this.medicinesService.deleteMedecine(id);
  }
}
