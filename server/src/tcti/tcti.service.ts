import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Tcti } from './tcti.entity';
import { Repository } from 'typeorm';
import { CreateTctiDto } from './dto/create-tcti.dto';
import { User } from 'src/auth/user.entity';

@Injectable()
export class TctiService {
  constructor(
    @InjectRepository(Tcti)
    private tctiRepository: Repository<Tcti>,
  ) {}

  async createOrUpdateTcti(user: User, dto: CreateTctiDto): Promise<Tcti> {
    let result = '';
    result += dto.indoor >= 50 ? 'I' : 'O';
    result += dto.solo >= 50 ? 'S' : 'T';
    result += dto.plan >= 50 ? 'P' : 'A';
    result += dto.exploration >= 50 ? 'E' : 'R';

    let tcti = await this.tctiRepository.findOneBy({ user: { id: user.id } });

    if (tcti) {
      tcti.indoor = dto.indoor;
      tcti.solo = dto.solo;
      tcti.plan = dto.plan;
      tcti.exploration = dto.exploration;
      tcti.result = result;
    } else {
      tcti = this.tctiRepository.create({ ...dto, user, result });
    }

    return this.tctiRepository.save(tcti);
  }
}
