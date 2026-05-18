import jwt from "jsonwebtoken";

const employeeAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Ensure this token belongs to an employee
    if (decoded.role !== "employee") {
      return res.status(403).json({ message: "Access denied. Employees only." });
    }

    req.employee = decoded;

    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default employeeAuth;
