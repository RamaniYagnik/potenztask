const registrationModel = require("../../model/registrationmodel/Registrationmodel.js");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await registrationModel.findOne({ email });
    if (existingUser) {
      return res.json({
        success: false,
        message: "User Already Exists",
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const register = new registrationModel({ name, email, password: hashedPassword });
    await register.save();

    res.json({
      success: true,
      data: register,
      message: "User Registered Successfully",
    });
  } catch (error) {
    console.error(error);
    res.json({
      success: false,
      message: error.message || "Registration Failed",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await registrationModel.findOne({ email });
    if (!user) {
      return res.json({
        success: false,
        message: "User Not Found",
      });
    }

    const comparePassword = await bcryptjs.compare(password, user.password);
    if (!comparePassword) {
      return res.json({
        success: false,
        message: "Password Is Incorrect",
      });
    }

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({
      token, // ✅ send token clearly
      success: true,
      message: "Login Successful",
    });
  } catch (error) {
    console.error(error);
    res.json({
      success: false,
      message: error.message || "Login Failed",
    });
  }
};

module.exports = { signup, login };
