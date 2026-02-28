const express = require("express");
const managerRoute = express.Router();

const managerController = require("../../controller/manager.controller");
const { verifyToken, isAdmin } = require("../../middleware/auth.middleware");

managerRoute.post("/add", verifyToken, isAdmin, managerController.addManager);
managerRoute.get("/all", verifyToken, managerController.getAllManagers);
managerRoute.delete("/delete/:id", verifyToken, managerController.deleteManager);

module.exports = managerRoute;
