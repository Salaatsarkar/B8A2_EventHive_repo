import app from "./app";
import { userTableDB } from "./config/db";
import { config } from "./config/env";

const main = async() =>{

    await userTableDB()

    app.listen(config.port, () =>{
        console.log(`Server is running on port ${config.port} `)
    })

}

main()