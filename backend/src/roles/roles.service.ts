import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly rolesRepo: Repository<Role>,
  ) {}

  async createRole(createRoleDto: CreateRoleDto) {
    const newRole = this.rolesRepo.create(createRoleDto);
    return await this.rolesRepo.save(newRole);
  }

  getAllRoles() {
    return this.rolesRepo.find();
  }

  getRole(id: number) {
    return this.rolesRepo.findOneBy({ id: id });
  }

  getRolebyname(name: string) {
    return this.rolesRepo.findOneBy({ name: name });
  }

  updateRole(id: number, updateRoleDto: UpdateRoleDto) {
    this.rolesRepo.update(id, updateRoleDto);
  }

  deleteRole(id: number) {
    this.rolesRepo.delete(id);
  }
}
