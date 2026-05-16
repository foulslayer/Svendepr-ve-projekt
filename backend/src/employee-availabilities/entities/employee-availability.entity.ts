import { Booking } from 'src/bookings/entities/booking.entity';
import { Employee } from 'src/employees/entities/employee.entity';
import { Service } from 'src/services/entities/service.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
  OneToOne,
} from 'typeorm';
@Entity()
export class EmployeeAvailability {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'time', nullable: false })
  start_time: string;

  @Column({ type: 'time', nullable: false })
  end_time: string;

  @Column({ nullable: false })
  date: Date;

  @Column({ type: 'varchar', length: 100, nullable: true })
  description: string;

  @Column({ nullable: false, default: false })
  is_booked: boolean;

  @Column({ nullable: false, default: true })
  is_available: boolean;

  @ManyToOne(() => Service, (service) => service.employeeAvailabilities, {
    nullable: true,
  })
  @JoinColumn()
  service: Service | null;

  @ManyToOne(() => Employee, (employee) => employee.employeeAvailabilities)
  @JoinColumn()
  employee: Employee;

  @OneToOne(() => Booking, (booking) => booking.employeeAvailability, {
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  booking?: Booking;
}
