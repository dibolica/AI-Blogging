import { DataTypes } from "sequelize";
import { sequelize } from "./index.js";
import { User } from "./User.js";

export const Blog = sequelize.define("Blog", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  tags: { type: DataTypes.ARRAY(DataTypes.STRING) },
});

User.hasMany(Blog, { onDelete: "CASCADE" });
Blog.belongsTo(User);
