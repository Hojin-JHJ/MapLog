import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { TctiService } from './tcti.service';
import { User } from 'src/auth/user.entity';
import { CreateTctiDto } from './dto/create-tcti.dto';
import { GetUser } from 'src/@common/decorators/get-user.decorator';
import { AuthGuard } from '@nestjs/passport';

@Controller('tcti')
@UseGuards(AuthGuard())
export class TctiController {
  constructor(private readonly tctiService: TctiService) {}

  @Post()
  createOrUpdateTcti(@GetUser() user: User, @Body() dto: CreateTctiDto) {
    return this.tctiService.createOrUpdateTcti(user, dto);
  }
}
