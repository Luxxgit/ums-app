import { User } from "../entities/user.entity";
import { UpdateUserDto } from "./update-user.dto";
import { UserDto } from "./user.dto";

export class UserMapper {

    static mapUserToUserDto(user: User): UserDto {
        const userDto = new UserDto();
        userDto.id = user.id;
        userDto.email = user.email.toLowerCase();
        userDto.name = user.name;
        userDto.lastName = user.lastName.toUpperCase();
        userDto.province = user.province;
        userDto.created_at = user.created_at;
        userDto.updated_at = user.updated_at;
        userDto.deleted_at = user.deleted_at; // poi andiamo in user.servce e facciamo metodo .map dove c'è il find()!!
       return userDto;
    }

    static updateUserEntity(entity: User, updateDto: UpdateUserDto): User {
        // Controlliamo se l'utente ha passato un nuovo nome nella richiesta
        if (updateDto.name !== undefined) {
            entity.name = updateDto.name; // Aggiorniamo con il nuovo valore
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
        // Se c'è anche la password, potresti aggiornare pure quella (magari dopo averla criptata)
        if (updateDto.passowrd !== undefined) {
            entity.password = updateDto.passowrd; 
        }

        return entity; // Restituisce l'entità modificata pronta per il .save()
    }
}

/*
Se la tua applicazione non prevede mai che i campi possano essere svuotati, il metodo del professore (if (updateDto.name))
funziona benissimo e si usa spesso per semplicità.
Se vuoi essere rigorosa al 100% e gestire anche la cancellazione dei dati, il controllo !== undefined è tecnicamente più corretto.
*/