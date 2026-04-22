
import {Department} from "../models/department.js";


async function saveDepartment(req,res){
    try{
        const department= await  Department.create(
            req.body
        )
        if(!department){
            res.status(500).json({
                message: 'department did not save correctly',
            })
        }
        res.status(200).json({
            message: 'Department saved successfully',
            data:department
        })

    }catch(err){
        console.log(err);
        res.status(500).json({
            message: 'Error',
            error: err.message
        })
    }
}



async function getDepartment(req,res){
    try{
        const departments = await Department.find()

        if(!departments){
            res.status(500).json({
                message: 'department did not get correctly',
            })
        }
        res.status(200).json({
            message: 'Department saved successfully',
            data:departments
        })

    }catch(err){
        console.log(err);
        res.status(500).json({
            message: 'Error in department data fetching',
            error: err.message
        })
    }
}


async function updateDepartment(req,res){
    try{
        const id = req.params.id;
        const department = await Department.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        )
        if(!department){
            res.status(404).json({
                message: 'Department not found'
            })
        }
        res.status(200).json({
            message: 'Department update successfully',
            data:department
        })

    }catch(err){
        console.log(err);
        res.status(500).json({
            message: 'Error',
            error: err.message
        })
    }
}



async function deleteDepartment(req,res){
    try{
        const id = req.params.id;
        const department = await Department.findByIdAndDelete(id)
        if(!department){
            res.status(404).json({
                message: 'Department not found'
            })
        }
        res.status(200).json({
            message: 'Department delete successfully',
        })

    }catch(err){
        res.status(500).json({
            message: 'Error',
            error: err.message
        })
    }
}

export default {saveDepartment,getDepartment,updateDepartment,deleteDepartment};