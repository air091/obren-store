import { Module } from '@nestjs/common';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ProductsModule } from './products/products.module.js';
import { CloudinaryModule } from './cloudinary/cloudinary.module.js';
import { CategoriesModule } from './categories/categories.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, UsersModule, AuthModule, ProductsModule, CloudinaryModule, CategoriesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
