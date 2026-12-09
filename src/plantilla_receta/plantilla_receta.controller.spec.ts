import { Test, TestingModule } from '@nestjs/testing';
import { PlantillaRecetaController } from './plantilla_receta.controller.js';
import { PlantillaRecetaService } from './plantilla_receta.service.js';

describe('PlantillaRecetaController', () => {
  let controller: PlantillaRecetaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlantillaRecetaController],
      providers: [PlantillaRecetaService],
    }).compile();

    controller = module.get<PlantillaRecetaController>(PlantillaRecetaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
