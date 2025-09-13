const express = require("express");
const router = express.Router();
const {auth,roleCheck} = require("../middelware/auth");
const {refreshToken,createDefaultAdmin,createUserAccount,loginUser} = require("../controller/authController");


router.post("/addAdmin",auth,roleCheck(["admin"]),createDefaultAdmin);

router.post("/refresh",refreshToken);

router.post("/register",createUserAccount);

router.post("/login",loginUser);

module.exports = router;