import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Contacts {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    phone: string;

    @Column()
    address: string;

    @Column('text')
    description: string;
}
