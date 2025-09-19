import dotenv from "dotenv";
import path from "path";
import Joi from "joi";

dotenv.config({ path: path.join(__dirname, '../../.env') });

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string().valid('production', 'development', 'test', 'dev').required(),
    PORT: Joi.number().default(3000),
    DATABASE_HOST: Joi.string().required().description('Mysql url'),
    DATABASE_PORT: Joi.string().required().description('Mysql port'),
    DATABASE_USER: Joi.string().required().description('Mysql user'),
    DATABASE_PASSWORD: Joi.string().required().description('Mysql password'),
    DATABASE_DATABASENAME: Joi.string().required().description('Mysql database name'),
  })
  .unknown();

const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export default {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  mysql: {
    url: envVars.DATABASE_HOST,
    port: envVars.DATABASE_PORT,
    user: envVars.DATABASE_USER,
    password: envVars.DATABASE_PASSWORD,
    databaseName: envVars.DATABASE_DATABASENAME
  }
};
