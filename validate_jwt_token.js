import jwt from "jsonwebtoken";
import { ApiResPonse } from "../utils/ApiResponse.js";
import User from "../models/user.model.js";
// const { verify, decode } = jwt;

export const validate_jwt_token = async (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token)
      return res.status(400).json(new ApiResPonse(400, "Token is required"));

    jwt.verify(
      token.split(" ")[1],
      process.env.JWT_SECRET,
      async (err, decode) => {
        console.log("err", err);
        console.log("decode", decode);

        if (err) {
          return res
            .status(400)
            .json(new ApiResPonse(400, "Invalid or expired token"));
        }
        // const decodToken = await jwt.decode(token);

        let user = await User.findById(decode?.id)
          .select("-password -__v")
          .lean();
        req.user = {
          ...user,
          profile: encodeURI(`${process.env.API_URL}/${user.profile}`),
        };
        next();
      }
    );
  } catch (error) {
    console.log("err:", error);
  }
};
