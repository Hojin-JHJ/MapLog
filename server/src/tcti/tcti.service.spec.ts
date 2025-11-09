import { Test, TestingModule } from '@nestjs/testing';
import { TctiService } from './tcti.service';

describe('TctiService', () => {
  let service: TctiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TctiService],
    }).compile();

    service = module.get<TctiService>(TctiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
