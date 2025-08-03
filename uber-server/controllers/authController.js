const User = require("../model/user");

const signUp = async (req, res) => {
  try {
    const { firstName, lastName, emailId, password } = req.body;

    if (!firstName || !emailId || !password) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    const existingUser = await User.findOne({ emailId });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await User.hashPassword(password);

    // Create the user
    const user = await User.create({
      firstName,
      lastName,
      emailId,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User created successfully",
      success: true,
      data: {
        user,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { emailId, password } = req.body;

    if (!emailId || !password) {
      res.status(401).send({
        message: "All Fields are required",
        success: false,
      });
    }

    const user = await User.findOne({ emailId }).select("+password");

    if (!user) {
      return res
        .status(401)
        .send({ message: "Invalid email or password", success: false });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res
        .status(401)
        .send({ message: "Invalid email or password", success: false });
    }

    const token = await user.generateAuthToken();
    res.cookie("token", token);

    res.status(200).send({
      message: "Logged In Successfully",
      user: user,
      token: token,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
      success: false,
    });
  }
};

module.exports = { signUp, loginUser };
