require('dotenv').config();

// npx sequelize-cli db:migrate --env dev
module.exports = {
    dev: {
        username: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_DATABASENAME,
        host: process.env.DATABASE_HOST,
        dialect: 'mysql'
    },
    prod: {
        username: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_DATABASENAME,
        host: process.env.DATABASE_HOST,
        dialect: 'mysql'
    }
};