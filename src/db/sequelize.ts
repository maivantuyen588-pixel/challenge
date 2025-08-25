import { Sequelize } from 'sequelize';

const init = () => {
  // TODO: move to env
    return new Sequelize(
        "test", 
        "root",
        "123456",
        {
          host: 'localhost',
          dialect: 'mysql'
        }
    );
}

const sequelize = init()

export default sequelize