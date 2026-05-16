import { Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { Service } from './entities/service.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { In } from 'typeorm';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly servicesRepo: Repository<Service>,
  ) {}

  async createService(createServiceDto: CreateServiceDto) {
    const newSevice = this.servicesRepo.create(createServiceDto);
    return await this.servicesRepo.save(newSevice);
  }

  getAllServices() {
    return this.servicesRepo.find();
  }

  getService(id: number) {
    return this.servicesRepo.findOneBy({ id: id });
  }

  async getServicesByIDs(service_ids: number[]) {
    return this.servicesRepo.find({ where: { id: In(service_ids) } });
  }

  updateService(id: number, updateServiceDto: UpdateServiceDto) {
    this.servicesRepo.update(id, updateServiceDto);
  }

  deleteService(id: number) {
    this.servicesRepo.delete(id);
  }
}
