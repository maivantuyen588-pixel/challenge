import { Sequelize } from 'sequelize';
import config from '../config/config'

const init = () => {
    return new Sequelize(
        config.mysql.databaseName, 
        config.mysql.user,
        config.mysql.password,
        {
          host: config.mysql.url,
          dialect: 'mysql',
          logging: console.log,
          pool: {
            max: 20,
            min: 10,
            acquire: 120000,
            idle: 60000
          }
        }
    );
}

const sequelize = init()

export default sequelize