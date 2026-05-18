import User from "../models/User.js";

export const updateUser = async (
  req,
  res
) => {

  try {

    const userId = req.user.id;

    const updatedUser =
      await User.findByIdAndUpdate(
        userId,
        req.body,
        {
          new: true,
        }
      ).select("-password");

    res.status(200).json(
      updatedUser
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};