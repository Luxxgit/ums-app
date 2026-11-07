import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { AuthService } from '../auth/auth.service';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService, AuthService, JwtService], // qui UsersService nei providers, NON anche in providers di auth.module.ts!!!
  exports: [UsersService] // DEVO ESPORTARE UserService qui per poterlo usare in auth !!!
})
export class UsersModule {}
