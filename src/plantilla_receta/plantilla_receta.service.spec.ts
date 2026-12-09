import { Test, TestingModule } from '@nestjs/testing';
import { PlantillaRecetaService } from './plantilla_receta.service.js';

describe('PlantillaRecetaService', () => {
  let service: PlantillaRecetaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlantillaRecetaService],
    }).compile();

    service = module.get<PlantillaRecetaService>(PlantillaRecetaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
