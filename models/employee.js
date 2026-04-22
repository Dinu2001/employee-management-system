import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true },
    number: { type: String, required: true, unique: true },
    position: { type: String, required: true },
    gender: { type: String, enum: ["MALE","FEMALE","OTHER"], required: true },
    personStatus: { type: String, enum: ["MARRIED","UNMARRIED"], required: true },

    password: { type: String, required: true },

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
        required: true
    }

},{timestamps: true});

export  const Employee = mongoose.model("Employee", employeeSchema);