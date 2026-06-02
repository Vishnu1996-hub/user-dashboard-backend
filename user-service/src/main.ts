import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.HOST || 'localhost',
      port: Number(process.env.PORT) || 3002,
    },
  });
  await app.listen();
}
bootstrap().catch((error: unknown) => {
  console.error('Microservice startup failed:', error);
  process.exit(1);
});
