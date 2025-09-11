import sequelize from "./config.js";
import "./associations.js"

const connectionToDB = async () => {
    try {

        await sequelize.sync({ alter: true });
    } catch (error) {
        console.error("failed:", error);
    }
}

export default connectionToDB;
