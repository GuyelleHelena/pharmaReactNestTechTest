import { Test, TestingModule } from '@nestjs/testing';
import { MedicinesService } from '../service/medicines.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicine } from '../entity/medicine.entity';
import { NotFoundException, HttpStatus } from '@nestjs/common';

describe('MedicinesService', () => {
  let service: MedicinesService;
  let repository: Repository<Medicine>;

  const mockMedicineRepository = {
    find: jest.fn(),
    findOneBy: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MedicinesService,
        {
          provide: getRepositoryToken(Medicine),
          useValue: mockMedicineRepository,
        },
      ],
    }).compile();

    service = module.get<MedicinesService>(MedicinesService);
    repository = module.get<Repository<Medicine>>(getRepositoryToken(Medicine));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // ==========================
  // getAllMedicines
  // ==========================
  describe('getAllMedicines', () => {
    it('should return medicines successfully', async () => {
      const medicines = [{ id: 1, name: 'Paracetamol', price: 5, stock: 5 }];
      mockMedicineRepository.find.mockResolvedValue(medicines);

      const result = await service.getAllMedicines();

      expect(repository.find).toHaveBeenCalled();
      expect(result.statusCode).toBe(HttpStatus.OK);
      expect(result.data).toEqual(medicines);
    });

    it('should return internal error if repository fails', async () => {
      mockMedicineRepository.find.mockRejectedValue(new Error());

      const result = await service.getAllMedicines();

      expect(result.statusCode).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
      expect(result.error).toBe('Internal Service Error');
    });
  });

  // ==========================
  // getMedicineById
  // ==========================
  describe('getMedicineById', () => {
    it('should return a medicine if found', async () => {
      const medicine = { id: 1, name: 'Ibuprofen', price: 6, stock: 2 };
      mockMedicineRepository.findOneBy.mockResolvedValue(medicine);

      const result = await service.getMedicineById(1);

      expect(repository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(result.statusCode).toBe(HttpStatus.OK);
      expect(result.data).toEqual(medicine);
    });

    it('should throw NotFoundException if medicine not found', async () => {
      mockMedicineRepository.findOneBy.mockResolvedValue(null);

      await expect(service.getMedicineById(1)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  // ==========================
  // createMedecine
  // ==========================
  describe('createMedecine', () => {
    it('should create and save a medicine', async () => {
      const dto = { name: 'Aspirin' };
      const created = { ...dto };
      const saved = { id: 1, ...dto };

      mockMedicineRepository.create.mockReturnValue(created);
      mockMedicineRepository.save.mockResolvedValue(saved);

      const result = await service.createMedecine(dto as any);

      expect(repository.create).toHaveBeenCalledWith(dto);
      expect(repository.save).toHaveBeenCalledWith(created);
      expect(result.statusCode).toBe(HttpStatus.CREATED);
      expect(result.data).toEqual(saved);
    });
  });

  // ==========================
  // updateMedecine
  // ==========================
  describe('updateMedecine', () => {
    it('should update a medicine', async () => {
      const existingMedicine = { id: 1, name: 'Old', price: 2, stock: 2 };

      mockMedicineRepository.findOneBy.mockResolvedValue(existingMedicine);
      mockMedicineRepository.update.mockResolvedValue({});

      const result = await service.updateMedecine(1, {
        name: 'New',
        price: 2,
        stock: 2,
      });

      expect(repository.update).toHaveBeenCalledWith(1, { name: 'New', price: 2, stock: 2 });
      expect(result.statusCode).toBe(HttpStatus.OK);
    });
  });

  // ==========================
  // deleteMedecine
  // ==========================
  describe('deleteMedecine', () => {
    it('should delete a medicine', async () => {
      const existingMedicine = { id: 1, name: 'Test', price: 2, stock: 2 };

      mockMedicineRepository.findOneBy.mockResolvedValue(existingMedicine);
      mockMedicineRepository.delete.mockResolvedValue({});

      const result = await service.deleteMedecine(1);

      expect(repository.delete).toHaveBeenCalledWith(1);
      expect(result.statusCode).toBe(HttpStatus.NO_CONTENT);
    });
  });
});
