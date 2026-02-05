import { DataTypes } from "sequelize";
import { sequlize } from "../config/database";


export const product=sequlize.define(
    'product',
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        name:{
            type:DataTypes.STRING,
            allowNull:false
            
        }
    },
     {
        tableName:'Product'
     }

)