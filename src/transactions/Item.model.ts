import { Column, Model, Table, DataType } from 'sequelize-typescript';
@Table

export class Item extends Model {
    @Column({
        type: DataType.STRING,
        primaryKey: true
    })
    declare id: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  type: string;


  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  quantity: number;


  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  pricePerUnit: number;


  @Column({
    type: DataType.BOOLEAN,
    allowNull: false
  })
  hasImage: boolean;

}
