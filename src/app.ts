import express from 'express'
import mongoose from 'mongoose';

interface App_Interface{
    startServer():void;
    connectDatabase():void;
    initializeRoutes():void;
}

export default class App implements App_Interface{
    port: number
    app: express.Application

    constructor(){
        this.port = 3000
        this.app = express()

        this.startServer()
        this.connectDatabase()
        this.initializeRoutes()
    }

    startServer():void{
        this.app.listen(this.port,()=>{
            console.log(`server running on ${this.port}`)
        })

    }
    async connectDatabase():Promise<void>{
        try{
            await mongoose.connect("")
            console.log("Database connect")
        }
        catch(err){
            console.log(err)
        }

    }
    initializeRoutes():void{
        this.app.use(express.json())
    }
}