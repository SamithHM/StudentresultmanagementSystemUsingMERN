const jwt = require("jsonwebtoken");

module.exports = (role) => {
  return (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "No token provided" });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // If a specific role is required, enforce it
      if (role && decoded.role !== role) {
        return res.status(403).json({ msg: "Access Denied" });
      }

      req.user = decoded; // { id, role }
      next();
    } catch (err) {
      res.status(401).json({ msg: "Invalid token" });
    }
  };
};
