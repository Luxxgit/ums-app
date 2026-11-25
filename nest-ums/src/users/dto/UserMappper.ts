import { User } from "../entities/user.entity";
import { UpdateUserDto } from "./update-user.dto";
import { UserDto } from "./user.dto";

export class UserMapper {
    static mapUserToUserDto(user: User): UserDto {
        const userDto = new UserDto();
        userDto.id = user.id;
        userDto.name = user.name;
        userDto.lastName = user.lastName?.toUpperCase() ?? '';
        userDto.fiscalCode = user.fiscalCode;
        userDto.phone = user.phone;
        userDto.province = user.province;
        userDto.email = user.email.toLowerCase();
        userDto.created_at = user.created_at;
        userDto.updated_at = user.updated_at;
        userDto.deleted_at = user.deleted_at;
       return userDto;
    }
    // NUOVO METODO: Mappa un array di utenti in un array di Dto
    static mapUsersToUserDtos(users: User[]): UserDto[] {
        return users.map(user => UserMapper.mapUserToUserDto(user));
    }
    static updateUserEntity(entity: User, updateDto: UpdateUserDto): User {
        if (updateDto.name !== undefined) {
            entity.name = updateDto.name; 
        }
        if (updateDto.lastName !== undefined) {
            entity.lastName = updateDto.lastName;
        }
        if (updateDto.email !== undefined) {
            entity.email = updateDto.email;
        }
        if (updateDto.fiscalCode !== undefined) {
            entity.fiscalCode = updateDto.fiscalCode;
        }
        if (updateDto.phone !== undefined) {
            entity.phone = updateDto.phone;
        }
        if (updateDto.province !== undefined) {
            entity.province = updateDto.province;
        }
        if (updateDto.password !== undefined) {
            entity.password = updateDto.password; 
        }
        return entity;
    }
}
