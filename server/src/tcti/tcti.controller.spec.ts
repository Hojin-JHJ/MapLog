import { Test, TestingModule } from '@nestjs/testing';
import { TctiController } from './tcti.controller';

describe('TctiController', () => {
  let controller: TctiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TctiController],
    }).compile();

    controller = module.get<TctiController>(TctiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
