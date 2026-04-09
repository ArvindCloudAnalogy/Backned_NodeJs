const { Employee } = require("../models/employee.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models/user.model.js");




//GET EMPLOYEE  get/api/employees
const getEmployees = async (req, res) => {
    try {
        const { department } = req.query;
        const where = {};
        if (department) {
            where.department = department;
        }

        const employees = (await Employee.find(where)).toSorted({ createdAt: -1 }).populate("userId", "email role").lean();
        const result = employees.map((emp) => ({
            ...emp,
            id: emp._id.toString(),
            user: emp.userId ?
                {
                    email: emp.userId.email,
                    role: emp.userId.role
                } : null

        }));
        return res.json(result);



    } catch (error) {
        return res.status(500).json({
            message: "Failed To fetch Employees"
        });

    }
}

// Create Employee   post /api/employees    

const createEmployees = async (req, res) => {

    try {

        const { firstName, lastName, email, phone, position, department, basicSalary,
            allowances, deductions, joinDate, password, role, bio } = req.body;


        if (!email || !password || !firstName || !lastName) {
            return res.status(400).json({
                message: "All Fields are Required"
            });
        }

        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({
            email,
            password: hash,
            role: role || "EMPLOYEE",

        });

        const employee = await Employee.create({
            userId: user._id,
            firstName,
            lastName,
            email,
            phone,
            position,
            department: department || "Engineering",
            basicSalary: Number(basicSalary) || 0,
            allowances: Number(allowances) || 0,
            deductions: Number(deductions) || 0,
            joinDate: new Date(joinDate),
            bio: bio || "",

        });

        return res.status(201).json({
            success: true,
            employee
        });


    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                error: "Email Already Exists"
            });
        }
        console.error("Create Employee Error:", error)
        return res.status(500).json({
            error: "Failed to Create Employee"

        });

    }

}


// Update Employee   put /api/employees/:id    

const updateEmployees = async (req, res) => {
    try {


        const { id } = req.params;
        const { firstName, lastName, email, phone, position, department, basicSalary,
            allowances, deductions, password, role, bio, employementStatus } = req.body;


        const employee = await Employee.findById(id);
        if (!employee) {
            res.status(404).json({
                error: "Employee Not Found"
            })
        }




        await Employee.findByIdAndUpdate(id, {

            firstName,
            lastName,
            email,
            phone,
            position,
            department: department || "Engineering",
            basicSalary: Number(basicSalary) || 0,
            allowances: Number(allowances) || 0,
            deductions: Number(deductions) || 0,
            employementStatus: employementStatus || "ACTIVE",
            bio: bio || "",

        });



        const userUpdate = { email }
        if (role) {
            userUpdate.role = role;
        }
        if (password) {
            userUpdate.password = await bcrypt.hash(password, 10);
        }

        await User.findByIdAndUpdate(employee.userId, userUpdate);

        return res.status(200).json({
            success: true
        });


    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                error: "Email Already Exists"
            });
        }

        return res.status(500).json({
            error: "Failed to Update Employee"

        });

    }

}

// Delete Employee   delete /api/employees/:id    

const deleteEmployees = async (req, res) => {


    try {
        const { id } = req.params;
        const employee = await Employee.findById(id);
        if (!employee) {
            return res.status(404).json({
                error: "Employee Not Found"
            });
        }

        employee.isDeleted = true;
        employee.employementStatus = "INACTIVE";

        await employee.save();
        return res.json({ success: true });

    } catch (error) {
        return res.status(500).json({
            error: "Failed to Delete Employee"
        });

    }
}










module.exports = { getEmployees, createEmployees, updateEmployees, deleteEmployees };