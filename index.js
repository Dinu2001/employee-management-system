import express from 'express';
import dotenv from 'dotenv';
import mongoose from "mongoose";
import departmentRouter from "./routers/department.router.js";
import employeeRouter from "./routers/employee.router.js";
import authRouter from "./routers/auth.router.js";

dotenv.config();


const app = express();

app.use(express.json())

const PORT = process.env.PORT




app.use("/department",departmentRouter)
app.use("/employee",employeeRouter)
app.use("/login",authRouter)





async function connect(){
    const connection = await mongoose.connect(process.env.DATABASE_URI);
    if(connection){
        console.log("Connected to database...");
    }else{
        await mongoose.connect(process.env.DATABASE_URI);
    }
}


app.listen(PORT, async () => {
    await connect()
    console.log(`Listening on port ${PORT}`);
})


export default app;
