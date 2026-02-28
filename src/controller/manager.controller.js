const Manager = require("../model/manager.model");
const bcrypt = require("bcryptjs");
exports.addManager = async (req, res) => {
    try {
        const { name, email, password, confirm_password, salary, designation, status } = req.body;

        if (password !== confirm_password) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        const existingManager = await Manager.findOne({ email });
        if (existingManager) {
            return res.status(400).json({ message: "Manager email already exists" });
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

        const newManager = await Manager.create({
            name,
            email,
            password: hashedPassword,
            confirm_password: hashedPassword,
            salary,
            designation,
            status: status !== undefined ? status : true,
            created_date: new Date().toISOString(),
            updated_date: new Date().toISOString()
        });

        res.status(201).json({ message: "Manager added successfully", data: newManager });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllManagers = async (req, res) => {
    try {
        const managers = await Manager.find();
        res.status(200).json({ data: managers });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteManager = async (req, res) => {
    try {
        const id = req.params.id;
        const deletedManager = await Manager.findByIdAndDelete(id);
        if (!deletedManager) {
            return res.status(404).json({ message: "Manager not found" });
        }
        res.status(200).json({ message: "Manager deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
