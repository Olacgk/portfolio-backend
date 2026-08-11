import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/api/projects (GET) renvoie une liste paginée publique', () => {
    return request(app.getHttpServer())
      .get('/api/projects')
      .expect(200)
      .expect((res) => {
        expect(res.body.data).toHaveProperty('items');
        expect(res.body.data).toHaveProperty('total');
      });
  });

  it('/api/projects (POST) sans token est rejeté', () => {
    return request(app.getHttpServer())
      .post('/api/projects')
      .send({ title: 'Test', slug: 'test', description: 'Test' })
      .expect(401);
  });
});
