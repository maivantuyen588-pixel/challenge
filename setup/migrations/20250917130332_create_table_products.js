'use strict'


module.exports = {
    up: async (queryInterface, _Sequelize) => {
        return queryInterface.sequelize.query(`
            CREATE TABLE IF NOT EXISTS \`products\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`name\` varchar(255) NOT NULL,
                \`category\` varchar(255) NOT NULL,
                \`price\` int NOT NULL DEFAULT 0,
                \`description\` TEXT NULL,
                \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\` timestamp NULL ON UPDATE CURRENT_TIMESTAMP,
                \`deleted_at\` timestamp NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
        `);
    },

    down: async (queryInterface, _Sequelize) => {
        return queryInterface.sequelize.query('DROP TABLE products;');
    }
};
