import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeAvailabilitysService } from './employee-availabilities.service';

describe('EmployeeAvailabilitysService', () => {
  let service: EmployeeAvailabilitysService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmployeeAvailabilitysService],
    }).compile();

    service = module.get<EmployeeAvailabilitysService>(
      EmployeeAvailabilitysService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
