import Role from "../models/Role.js";

export const createRole = async (req, res) => {
  try {
    const role = await Role.create(req.body);
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
