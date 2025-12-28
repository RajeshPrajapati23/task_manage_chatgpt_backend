import path from "path";
import fs from "fs";
import * as fs2 from "fs/promises";
import User from "../models/user.model.js";
import { compare } from "bcryptjs";
import { ApiResPonse } from "../utils/ApiResponse.js";

export const createUser = async (req, res, next) => {
  try {
    console.log("Uploaded file:", req.file);

    const { name, email, password } = req.body;

    // 1. Validate fields first
    if (!name || !email || !password) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res
        .status(400)
        .json({ msg: "Some fields are missing", succ: false });
    }

    // 2. Validate file exists
    if (!req.file) {
      return res
        .status(400)
        .json({ msg: "Profile image required", succ: false });
    }

    // 3. Check file size
    if (req.file.size > 1024 * 1024) {
      fs.unlink(req.file.path, () => {});
      return res
        .status(400)
        .json({ msg: "File is larger than 1 MB", succ: false });
    }

    // 4. Check if user exists
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      fs.unlink(req.file.path, () => {});
      return res.status(400).json({ msg: "Email is taken", succ: false });
    }

    // 5. Create new user
    const user = new User({
      name,
      email,
      password, // will be hashed by pre('save')
      profile: req.file.filename,
    });

    await user.save(); // IMPORTANT

    // 6. Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    return res
      .status(200)
      .json({ msg: "Successfully created", succ: true, data: userResponse });
  } catch (err) {
    console.error(err);
    // remove file if error occurs
    if (req.file) fs.unlink(req.file.path, () => {});
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res
      .status(400)
      .json({ succ: false, msg: "All fields are required" });
  }
  const user = await User.findOne({ email });
  console.log("user", user);

  if (!user) {
    return res.status(400).json({ succ: false, msg: "user is not found" });
  }
  const isMatch = await user.isPasswordCorrect(password);

  if (!isMatch) {
    return res
      .status(400)
      .json({ succ: false, msg: "password does not match" });
  }
  let token = await user.generateAuthToken();
  return res.status(200).json({ succ: true, token, msg: "login successfully" });
};

export const get_profile_cotroller = async (req, res, next) => {
  return res
    .status(200)
    .json(new ApiResPonse(200, "Profile fetched successfully", req.user));
};

export const update_profiler_controller = async (req, res, next) => {
  try {
    const { name, email, profile } = req.body || {};
    console.log("req.file", req.file);

    if (!name) {
      await fs2.unlink(req.file.path);
      return res.status(400).json(new ApiResPonse(400, "name is required"));
    }
    let user = await User.findById(req.user._id);

    let udpatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        profile: req.file.filename,
        name,
      },
      { new: true }
    )
      .select("-password -__v")
      .lean();
    // console.log("user", user.profile);
    // console.log("udpatedUser", udpatedUser);
    return res
      .status(200)
      .json(new ApiResPonse(200, "updated successfully", udpatedUser));
  } catch (error) {
    return res.status(500).json(new ApiResPonse(500, error.message));
  }
};
