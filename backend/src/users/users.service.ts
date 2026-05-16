import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { Role } from 'src/roles/entities/role.entity';
import { RolesService } from 'src/roles/roles.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    // @InjectRepository(Role)
    private readonly usersRepo: Repository<User>,
    private rolesService: RolesService,
  ) {}

  async createUser(createUserDto: CreateUserDto) {
    let role: Role;

    if (createUserDto.role_id) {
      const foundRole = await this.rolesService.getRole(createUserDto.role_id);

      if (!foundRole) {
        throw new Error(`Role id ${createUserDto.role_id} was not found`);
      }
      role = foundRole;
    } else {
      const customerRole = await this.rolesService.getRolebyname('customer');

      if (!customerRole) throw new Error(`Default role 'customer' not found`);

      role = customerRole;
    }

    const hashpassword = await bcrypt.hash(createUserDto.password, 10);

    const user = this.usersRepo.create({
      first_name: createUserDto.first_name,
      last_name: createUserDto.last_name,
      email: createUserDto.email,
      password: hashpassword,
      tlf: createUserDto.tlf,
      role,
    });
    const savedUser = await this.usersRepo.save(user);

    const { password: _, ...result } = savedUser;
    // I take the password property from savedUser and with rest i make a new object.
    // so i don't expose my password in return result

    return result;
  }

  async findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }

  getAllUsers() {
    return this.usersRepo.find();
  }

  getUser(id: number) {
    return this.usersRepo.findOneBy({ id: id });
  }

  updateUser(id: number, updateUserDto: UpdateUserDto) {
    this.usersRepo.update(id, updateUserDto);
  }

  deleteUser(id: number) {
    this.usersRepo.delete(id);
  }
}
