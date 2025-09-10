import sequelize from "./config.js";
import "./associations.js"
const connectionToDB=async()=>{
    try{
        await sequelize.sync({force:true, logging: console.log})
        console.log("synced");
        
    }catch(error){
        console.log("failed")
    }
}
export default connectionToDB