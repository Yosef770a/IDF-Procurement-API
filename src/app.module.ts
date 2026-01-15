import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TransactionsModule } from './transactions/transactions.module';
import { SequelizeModule}  from '@nestjs/sequelize';
import { Item } from './transactions/Item.model';
import { ImagesModule } from './images/images.module';


@Module({
  imports: [ SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '1234',
      database: 'idf-procurement',
      models: [Item],
      autoLoadModels: true,
      synchronize: true,
    }),
    TransactionsModule,
    ImagesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

