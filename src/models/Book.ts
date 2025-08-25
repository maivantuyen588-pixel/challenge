import moment from 'moment'
import sequelize from '../db/sequelize'
import Sequelize from 'sequelize'

const Book = sequelize.define(
    'book',
    {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true,
            field: 'id' 
        },
        title: {
            type: Sequelize.STRING,
            allowNull: false,
            field: 'title'
        },
        author: {
            type: Sequelize.STRING,
            field: 'author',
            allowNull: true,
            defaultValue: ''
        },
        publishedDate: {
            field: 'published_date',
            type: Sequelize.DATE,
            allowNull: true,
            defaultValue: null
        }
    },
    {
        timestamps: true,
        underscored: true,
        tableName: 'books',
    }
)

export default Book
