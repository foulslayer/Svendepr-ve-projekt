import { EmployeeAvailability } from 'src/employee-availabilities/entities/employee-availability.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
  OneToOne,
} from 'typeorm';
@Entity()
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.bookings)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToOne(
    () => EmployeeAvailability,
    (EmployeeAvailability) => EmployeeAvailability.booking,
    {
      onDelete: 'CASCADE',
    },
  )
  employeeAvailability: EmployeeAvailability;
}
