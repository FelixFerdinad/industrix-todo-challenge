'use strict';
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Categories', [
      { name: 'Frontend', color: 'blue', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Backend', color: 'green', createdAt: new Date(), updatedAt: new Date() },
      { name: 'SEO', color: 'orange', createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },
  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Categories', null, {});
  }
};