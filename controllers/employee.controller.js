import {Employee} from "../models/employee.js";

import bcrypt from "bcryptjs";

async function saveEmployee(req,res){
    try{
        const {firstName, lastName, age,email, number,position,gender,personStatus,password,department} =req.body;
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const employee = await Employee.create({
                firstName, lastName, age,email, number,position,gender,personStatus, password: hashedPassword,department
        })
        if(!employee){
            res.status(400).json({
                message:"Employee saving error"
            })
        }
        res.status(200).json({
            message:"Employee saved successfully",
            data:employee
        })

    }catch(err){
        console.log(err);
            res.status(500).json({
                message:"Error in saving employee",
                error:err.message
            })
    }
}


async function getAllEmployee(req,res){
    try{
        const employee = await Employee.find()
        if(!employee){
            res.status(400).json({
                message:"Employee data getting error"
            })
        }
        res.status(200).json({
            message:"Employee data",
            data:employee
        })

    }catch(err){
        console.log(err);
        res.status(500).json({
            message:"Error in getting employee data",
            error:err.message
        })
    }
}






async function updateEmployee(req,res){
    try{
        const id = req.params.id;

        const employee = await Employee.findByIdAndUpdate(
            id,req.body,{new:true}
        )
        if(!employee){
            res.status(400).json({
                message:"Employee not found error"
            })
        }
        res.status(200).json({
            message:"Employee update successfully",
            data:employee
        })

    }catch(err){
        console.log(err);
        res.status(500).json({
            message:"Error in updating employee",
            error:err.message
        })
    }
}



async function deleteEmployee(req,res){
    try{
        const id = req.params.id;

        const employee = await Employee.findByIdAndDelete(
            id
        )
        if(!employee){
            res.status(400).json({
                message:"Employee not found error"
            })
        }
        res.status(200).json({
            message:"Employee delete successfully",
            data:employee
        })

    }catch(err){
        console.log(err);
        res.status(500).json({
            message:"Error in deleting employee",
            error:err.message
        })
    }
}




export default {saveEmployee,updateEmployee,deleteEmployee,getAllEmployee}
