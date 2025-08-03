const User = require("../model/user");

const getUserProfile = async (req, res) => {
  try {
    const user = req.user;

    res.status(200).send({
      message: "User fetch successfully",
      user: user,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
      success: false,
    });
  }
};

const logout = async (req, res) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
    });

    res.status(200).send({
      message: "Logout successfully",
      success: true,
    });
  } catch (error) {
    res.status(401).send({
      message: error.message,
      success: false,
    });
  }
};

module.exports = { getUserProfile, logout };
