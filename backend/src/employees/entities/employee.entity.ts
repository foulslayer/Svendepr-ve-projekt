import { EmployeeAvailability } from 'src/employee-availabilities/entities/employee-availability.entity';
import { Service } from 'src/services/entities/service.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
@Entity()
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 60, nullable: false })
  first_name: string;

  @Column({ type: 'varchar', length: 60, nullable: false })
  last_name: string;

  @Column({ type: 'varchar', length: 100, nullable: false, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  img_path: string;

  @Column({ type: 'varchar', length: 11, nullable: false, unique: true })
  tlf: string;

  @OneToMany(
    () => EmployeeAvailability,
    (employeeAvailability) => employeeAvailability.employee,
  )
  employeeAvailabilities: EmployeeAvailability[];

  @ManyToMany(() => Service, (service) => service.employees)
  @JoinTable({
    name: 'employee_service',
    joinColumn: { name: 'employee_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'service_id', referencedColumnName: 'id' },
  })
  services: Service[];
}
