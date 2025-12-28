import { model, Schema, Types } from "mongoose";

const taks_schema = new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  status: {
    type: String,
    required: true,
    trim: true,
    enum: {
      values: ["Active", "Inactive"],
      message: "{VALUE} is not a valid status",
    },
    default: "Active",
  },
  duedate: { type: Date, required: true },
  authorId: { type: Schema.Types.ObjectId, ref: "User" },
});

const Task = model("Task", taks_schema);
export default Task;
