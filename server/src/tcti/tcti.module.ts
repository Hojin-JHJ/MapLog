import { Module } from '@nestjs/common';
import { TctiController } from './tcti.controller';
import { TctiService } from './tcti.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tcti } from './tcti.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Tcti]), AuthModule],
  controllers: [TctiController],
  providers: [TctiService],
})
export class TctiModule {}
