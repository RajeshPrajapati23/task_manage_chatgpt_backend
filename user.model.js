import { model, Schema } from "mongoose";
import { compare, genSalt, hash } from "bcryptjs";
import jwt from "jsonwebtoken";

const user_schema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lower: true, trim: true },
  password: { type: String, required: true, min: 3, trim: true },
  profile: { type: String, required: true, trim: true },
});

user_schema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await genSalt(10);
  this.password = await hash(this.password, salt);
});

user_schema.methods.isPasswordCorrect = function (password) {
  return compare(password, this.password);
};

user_schema.methods.generateAuthToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

const User = model("User", user_schema);
export default User;
