const UserModel = require("../dao/models/User");
const { createHash } = require("../utils/bcrypt");

const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find().populate("cart");
    res.json({ status: "success", payload: users });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al obtener usuarios" });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.uid).populate("cart");
    if (!user) {
      return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
    }
    res.json({ status: "success", payload: user });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al obtener usuario" });
  }
};

const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;

    const exists = await UserModel.findOne({ email });
    if (exists) {
      return res.status(400).json({ status: "error", message: "Email ya registrado" });
    }

    const newUser = await UserModel.create({
      first_name,
      last_name,
      email,
      age,
      password: createHash(password),
      cart,
      role: role || "user"
    });

    res.status(201).json({ status: "success", payload: newUser });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al crear usuario" });
  }
};

const updateUser = async (req, res) => {
  try {
    const data = { ...req.body };

    if (data.password) {
      data.password = createHash(data.password);
    }

    const updatedUser = await UserModel.findByIdAndUpdate(req.params.uid, data, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
    }

    res.json({ status: "success", payload: updatedUser });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al actualizar usuario" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const deletedUser = await UserModel.findByIdAndDelete(req.params.uid);

    if (!deletedUser) {
      return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
    }

    res.json({ status: "success", message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Error al eliminar usuario" });
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};