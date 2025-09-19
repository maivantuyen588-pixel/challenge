import sequelize from '../db/sequelize'
import Sequelize from 'sequelize'

const Product = sequelize.define(
    'product',
    {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true,
            field: 'id' 
        },
        name: {
            type: Sequelize.STRING,
            allowNull: false,
            field: 'name'
        },
        category: {
            type: Sequelize.STRING,
            field: 'category',
            allowNull: false
        },
        price: {
            field: 'price',
            type: Sequelize.NUMBER,
            allowNull: false,
            defaultValue: 0
        },
        description: {
            field: 'description',
            type: Sequelize.TEXT,
            allowNull: true,
            defaultValue: ''
        }
    },
    {
        timestamps: true,
        underscored: true,
        tableName: 'products',
    }
)

export default Product
