import Task from "../models/task.model.js";
import { ApiResPonse } from "../utils/ApiResponse.js";

export const Create_taks_controller = async (req, res) => {
  const { title, description, duedate } = req.body || {};
  if (!title || !description || !duedate) {
    return res
      .status(400)
      .json(new ApiResPonse(400, "All Fields are required!"));
  }
  console.log("duedate", duedate);

  const date = duedate.replace(/[-]/g, "/").split("/");
  console.log("date", date);

  let [day, month, year] = date.map(Number);
  console.log(day, month, year);

  let mongoDate = new Date(Date.UTC(year, month - 1, day));
  console.log("mongoDate", mongoDate);

  if (isNaN(mongoDate.getTime()))
    return res.status(400).json(new ApiResPonse(400, "Invalid date"));

  let task = new Task({
    title,
    description,
    duedate: mongoDate,
    authorId: req.user._id,
  });
  await task.save();
  task = task.toObject();
  delete task._id;
  delete task.__v;
  return res.status(200).json(new ApiResPonse(200, "Task created!", task));
};
