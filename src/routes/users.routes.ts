import express = require("express");
import usersController = require("../controllers/users.controller");

const router = express.Router();

router.post("/register", usersController.register);
router.post("/login", usersController.login);
//router.get("/list", usersController.listUsers);

export = router;
