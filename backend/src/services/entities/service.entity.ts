import { EmployeeAvailability } from 'src/employee-availabilities/entities/employee-availability.entity';
import { Employee } from 'src/employees/entities/employee.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  ManyToMany,
} from 'typeorm';
@Entity()
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 60, nullable: false, unique: true })
  name: string;

  @ManyToMany(() => Employee, (employee) => employee.services, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  employees: Employee[];

  @OneToMany(
    () => EmployeeAvailability,
    (employeeAvailability) => employeeAvailability.service,
  )
  employeeAvailabilities: EmployeeAvailability[];
}
