import { Employee } from "../models/employee.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// async function login(req, res) {
//     try {
//         const { email, password } = req.body;
//
//         const employee = await Employee.findOne({ email });
//
//         if (!employee) {
//             return res.status(404).json({
//                 message: "Invalid email or password"
//             });
//         }
//
//         const isMatch = await bcrypt.compare(password, employee.password);
//
//         if (!isMatch) {
//             return res.status(401).json({
//                 message: "Invalid email or password"
//             });
//         }
//
//         const token = jwt.sign(
//             {
//                 id: employee._id,
//                 role: employee.position
//             },
//             process.env.JWT_SECRET,
//             { expiresIn: "1d" }
//         );
//
//         return res.status(200).json({
//             message: "Successfully logged in",
//             token
//         });
//
//     } catch (err) {
//         return res.status(500).json({
//             message: "Login error",
//             error: err.message
//         });
//     }
// }



async function login(req, res) {
    try{
      const {email,password} = req.body;
      const employee = await Employee.findOne({email});
      if(!employee){
          res.status(404).json({
              message:"user not found"
          });
      }

      const isMatch = await bcrypt.compare(password,employee.password);
      if(!isMatch){
          res.status(401).json({
              message:"user name or password is incorrect"
          })
      }

      const token = jwt.sign(
          {id:employee._id,role:employee.position},process.env.JWT_SECRET,{expiresIn:"1d"}
      );
      res.status(200).json({
          message:"successfully logged in",
          token:token,
      })

    }catch(err){
        console.log(err);
        res.status(500).send({
            message:"Server not responding",
        })
    }
}

export default {login}