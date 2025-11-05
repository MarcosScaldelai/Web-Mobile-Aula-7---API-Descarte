import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { DescarteModule } from './descarte/descarte.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://Scaldelai:02012022@webmobile.akeso8y.mongodb.net/?appName=WebMobile&retryWrites=true&w=majority'),
    DescarteModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}