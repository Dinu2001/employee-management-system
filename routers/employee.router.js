import express from "express";
import employeeController from "../controllers/employee.controller.js";


const router = express.Router();

router.post("/",employeeController.saveEmployee )
router.get("/", employeeController.getAllEmployee )
router.put("/:id",employeeController.updateEmployee )
router.delete("/:id",employeeController.deleteEmployee )

export default router;