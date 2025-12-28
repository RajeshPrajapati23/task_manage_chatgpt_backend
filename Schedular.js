import cron from "node-cron";
import dayjs from "dayjs";
import Task from "../models/task.model.js";
import User from "../models/user.model.js";
import { sendMail } from "./mailer.js";
console.log("App started");

cron.schedule("* * * * *", () => {
  console.log("Runs every minute");
});

cron.schedule(
  "* 8 * * *", // runs at 11:35 PM
  async () => {
    console.log("Scheduler is running");

    const today = dayjs().startOf("day");

    const tasks = await Task.find({
      duedate: { $gte: today.subtract(2, "day").toDate() },
    });
    console.log("tasks sched", tasks);

    for (const task of tasks) {
      const user = await User.findById(task.authorId);
      if (!user) continue;

      const date = dayjs(task.duedate).format("DD-MM-YYYY");

      await sendMail(
        user.email,
        task.title,
        "Task Due Reminder",
        `<h1>Task Due Date is ${date}</h1><p>${task.description}</p>`
      );
    }
  },
  {
    timezone: "UTC", // recommended
  }
);
