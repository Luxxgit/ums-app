import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name: 'users'}) 
export class User { 

    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 64, nullable: true}) 
    name: string;

    @Column({length: 64, nullable: true })
    lastName: string;

    @Column({unique: true, nullable: true})
    fiscalCode: string;

    @Column({length: 16, nullable: true})
    phone: string;
    
    @Column({length: 2, nullable: true})
    province: string;

    @Column({unique: true, nullable: false})
    email: string;

    @Column({length:64, nullable: true})
    password: string;

    @UpdateDateColumn ()
    updated_at: string;

    @DeleteDateColumn()
    deleted_at: string;

    @CreateDateColumn()
    created_at: string;
}