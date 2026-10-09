const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');
module.exports = sequelize.define('Session', {
  tokenHash: { type: DataTypes.STRING(64), primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  expiresAt: { type: DataTypes.DATE, allowNull: false },
  lastSeenAt: { type: DataTypes.DATE, allowNull: false },
}, { timestamps: true, indexes: [{ fields: ['userId'] }, { fields: ['expiresAt'] }] });
