import Permission from "../models/Permission.js";

export const createPermission = async (req, res) => {
  try {
    const permission = await Permission.create(req.body);
    res.json(permission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
