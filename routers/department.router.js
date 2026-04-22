import express from "express";
import departmentController from "../controllers/department.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";


const router = express.Router();

router.post("/",departmentController.saveDepartment )
router.get("/",authMiddleware,departmentController.getDepartment )
router.put("/:id",departmentController.updateDepartment )
router.delete("/:id",departmentController.deleteDepartment )


export default router;
