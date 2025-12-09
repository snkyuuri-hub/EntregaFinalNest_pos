import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ tableName: 'publishers' })
export class Publisher extends Model<Publisher> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  country: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  foundedYear: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  website: string;

  @Column({
    type: DataType.STRING,
    unique: true,
  })
  reference: string;

  @Column({
    type: DataType.STRING,
    defaultValue: 'ativo',
  })
  status: string;
}