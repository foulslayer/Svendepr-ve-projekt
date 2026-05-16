import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeAvailabilitiesController } from './employee-availabilities.controller';
import { EmployeeAvailabilitysService } from './employee-availabilities.service';

describe('EmployeeAvailabilitiesController', () => {
  let controller: EmployeeAvailabilitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeeAvailabilitiesController],
      providers: [EmployeeAvailabilitysService],
    }).compile();

    controller = module.get<EmployeeAvailabilitiesController>(
      EmployeeAvailabilitiesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
