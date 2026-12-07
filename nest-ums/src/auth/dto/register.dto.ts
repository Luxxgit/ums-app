/*export class RegisterDto {
    username: string;
    email: string;
    password: string;
}*/
import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from "../../users/dto/create-user.dto";

export class RegisterDto extends PartialType(CreateUserDto) {
    username?: string;
} //per usare PartialType abbiamo BISOGNO DI UN PACKAGE --> @nestjs/swagger

