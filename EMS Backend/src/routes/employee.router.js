const { Router } = require("express");

const {
    getEmployees,
    createEmployees,
    updateEmployees,
    deleteEmployees
} = require("../controller/employee.controller.js");

const { protect } = require("../middleware/admin.middleware.js");

const employeesRouter = Router();

employeesRouter.use(protect);

employeesRouter.get("/", getEmployees);
employeesRouter.post("/", createEmployees);
employeesRouter.put("/:id", updateEmployees);
employeesRouter.delete("/:id", deleteEmployees);

module.exports = employeesRouter;