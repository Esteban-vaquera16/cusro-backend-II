const { generateToken } = require("../utils/jwt");

const registerUser = async (req, res) => {
  try {
    res.status(201).json({
      status: "success",
      message: "Usuario registrado correctamente",
      payload: req.user
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al registrar usuario"
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const user = req.user;

    const token = generateToken(user);

    res
      .cookie("jwtCookieToken", token, {
        httpOnly: true
      })
      .json({
        status: "success",
        message: "Login correcto"
      });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al iniciar sesión"
    });
  }
};

const currentUser = async (req, res) => {
  try {
    res.json({
      status: "success",
      payload: {
        id: req.user._id,
        first_name: req.user.first_name,
        last_name: req.user.last_name,
        email: req.user.email,
        age: req.user.age,
        role: req.user.role,
        cart: req.user.cart
      }
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al obtener usuario actual"
    });
  }
};

const logoutUser = async (req, res) => {
  try {
    res.clearCookie("jwtCookieToken").json({
      status: "success",
      message: "Logout correcto"
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al cerrar sesión"
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  currentUser,
  logoutUser
};