import { User } from 'src/auth/user.entity';
import {
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity()
export class Tcti {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  indoor: number;

  @Column({ type: 'int' })
  solo: number;

  @Column({ type: 'int' })
  plan: number;

  @Column({ type: 'int' })
  exploration: number;

  @Column({ type: 'varchar', length: 4 })
  result: string;

  @OneToOne(() => User, (user) => user.tcti, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;
}
