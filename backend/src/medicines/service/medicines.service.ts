import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicine } from '../entity/medicine.entity';
import { CreateMedecineDto } from '../dto/createMedicineDto';
import { UpdateMedecineDto } from '../dto/updateMedicineDto';
import { ApiResponse } from 'src/utils/apiResponse';

@Injectable()
export class MedicinesService {
  constructor(
    @InjectRepository(Medicine)
    private readonly medicineRepository: Repository<Medicine>,
  ) {}

  async getAllMedicines(): Promise<ApiResponse<Medicine>> {
    try {
      const allMedicines = await this.medicineRepository.find();
      return {
        statusCode: HttpStatus.OK,
        message: 'Medicines Fetched successfully',
        data: allMedicines,
      };
    } catch (error: unknown) {
      console.log(error);
      return {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: `An Error occured while fetching medecines`,
        error: 'Internal Service Error',
      };
    }
  }

  async getMedicineById(id: number): Promise<ApiResponse<Medicine>> {
    const medicineFound = await this.medicineRepository.findOneBy({ id });
    if (!medicineFound) {
      throw new NotFoundException();
    }
    return {
      statusCode: HttpStatus.OK,
      message: 'Medicine Found successfully',
      data: medicineFound,
    };
  }

  async createMedecine(
    createMedecineDto: CreateMedecineDto,
  ): Promise<ApiResponse<Medicine>> {
    const newMedecine = this.medicineRepository.create(createMedecineDto);
    const medicineSaved = await this.medicineRepository.save(newMedecine);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Medicine Created successfully',
      data: medicineSaved,
    };
  }

  async updateMedecine(
    id: number,
    updateMedicineDto: UpdateMedecineDto,
  ): Promise<ApiResponse<Medicine>> {
    await this.getMedicineById(id);
    await this.medicineRepository.update(id, updateMedicineDto);
    return {
      statusCode: HttpStatus.OK,
      message: 'Medicine Updated successfully',
      data: null,
    };
  }

  async deleteMedecine(id: number): Promise<ApiResponse<Medicine>> {
    await this.getMedicineById(id);
    await this.medicineRepository.delete(id);
    return {
      statusCode: HttpStatus.NO_CONTENT,
      message: 'Medicine Deleted successfully',
      data: null,
    };
  }
}
