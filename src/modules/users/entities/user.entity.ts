import { GenderEnum } from "src/common";
import { DB_TABLES } from "src/database";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity(DB_TABLES.USERS)
export class UserEntity {

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    @Column({ unique: true })
    username: string

    @Column({
        type: 'enum',
        enum: GenderEnum
    })
    gender: GenderEnum

    @Column({ unique: true })
    email: string

    @Column({ unique: true })
    mobile: string

    @Column()
    password: string

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

}