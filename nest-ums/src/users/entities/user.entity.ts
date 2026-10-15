import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
//cosi vuol dire che questa classe Users rappresenterà una tabella  Users nel nostro database, vediamo come fare a creare tale tabella da qui
// metto le diverse proprietà coi diversi tipi (le sappiamo dal json che avevamo in json-server) // poi devo dire però quali sono colonne e campo autoincrementante
// poi devo utilizzare l'entity nel modulo users.module.ts
@Entity({name: 'users'}) 
export class User { 

    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: false, length: 64}) //lunghezza massima: 64 caratteri
    name: string;

    @Column({nullable: false, length: 64})
    lastName: string;

    @Column({unique: true, nullable: false})//unique: true = Questo campo deve essere unico per ogni riga
    fiscalCode: string;

    @Column()
    phone: string;
    
    @Column()
    province: string;

    @Column({unique: true, nullable: false})
    email: string;
}