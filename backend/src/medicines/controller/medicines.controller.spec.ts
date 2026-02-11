import { Test, TestingModule } from '@nestjs/testing';
import { MedicinesController } from './medicines.controller';
import { MedicinesService } from '../service/medicines.service';

describe('MedicinesController', () => {
  let controller: MedicinesController;
  let service: MedicinesService;

  const mockMedicinesService = {
    getAllMedicines: jest.fn(),
    createMedecine: jest.fn(),
    updateMedecine: jest.fn(),
    deleteMedecine: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MedicinesController],
      providers: [
        {
          provide: MedicinesService,
          useValue: mockMedicinesService,
        },
      ],
    }).compile();

    controller = module.get<MedicinesController>(MedicinesController);
    service = module.get<MedicinesService>(MedicinesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAllMedicines', () => {
    it('should return all medicines', async () => {
      const result = [{ id: 1, name: 'Paracetamol', price: 2.3, stock: 50 }];
      mockMedicinesService.getAllMedicines.mockResolvedValue(result);

      expect(await controller.getAllMedicines()).toEqual(result);
      expect(service.getAllMedicines).toHaveBeenCalled();
    });
  });

  describe('createMedecine', () => {
    it('should create a medicine', async () => {
      const dto = { name: 'Ibuprofen', price: 10, stock: 5 };
      const result = {
        statusCode: 201,
        message: 'Medicine created successfully',
        data: { id: 1, ...dto },
      };

      mockMedicinesService.createMedecine.mockResolvedValue(result);

      expect(await controller.createMedecine(dto as any)).toEqual(result);
      expect(service.createMedecine).toHaveBeenCalledWith(dto);
    });
  });

  describe('updateMedecine', () => {
    it('should update a medicine', async () => {
      const id = 1;
      const dto = { name: 'Updated name', stock: 2, price: 5 };
      const result = { id, ...dto };

      mockMedicinesService.updateMedecine.mockResolvedValue(result);

      expect(await controller.updateMedecine(dto as any, id)).toEqual(result);
      expect(service.updateMedecine).toHaveBeenCalledWith(id, dto);
    });
  });

  describe('deleteMedecine', () => {
    it('should delete a medicine', async () => {
      const id = 1;
      const result = {
        statusCode: 204,
        message: 'Medicine deleted successfully',
        data: null,
      };

      mockMedicinesService.deleteMedecine.mockResolvedValue(result);

      expect(await controller.deleteMedecine(id)).toEqual(result);
      expect(service.deleteMedecine).toHaveBeenCalledWith(id);
    });
  });
});
