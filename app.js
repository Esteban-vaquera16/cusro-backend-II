require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const passport = require("passport");

const initializePassport = require("./config/passport.config");
const sessionsRouter = require("./routes/sessions.router");
const usersRouter = require("./routes/users.router");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("DB conectada"))
  .catch((err) => console.log("Error DB:", err));

app.listen(process.env.PORT || 8080, () => {
  console.log("Servidor corriendo en puerto 8080");
});