import User from "../models/User.js";

export const authorize = (...requiredPermissions) => {
  return async (req, res, next) => {
    const user = await User.findById(req.userId).populate({
      path: "roles",
      populate: { path: "permissions" }
    });

    if (!user)
      return res.status(401).json({ message: "User not found" });

    const userPerms = user.roles.flatMap(role =>
      role.permissions.map(p => p._id.toString())
    );

    const isAllowed = requiredPermissions.every(p =>
      userPerms.includes(p)
    );

    if (!isAllowed)
      return res.status(403).json({ message: "Forbidden" });

    next();
  };
};
