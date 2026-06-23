import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database/database";

export class Veiculo extends Model{}

    Veiculo.init(
        {
            placa: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },

            modelo: {
                type: DataTypes.STRING,
                allowNull: false
            },

            ano: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            
            cor: {
                type: DataTypes.STRING,
                allowNull: false
            },

            preco: {
                type: DataTypes.STRING,
                allowNull: false
            },

            linkImagem: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },

        {
            sequelize,
            modelName: "Veiculo",
            tableName: "Veiculos"
        }
    );