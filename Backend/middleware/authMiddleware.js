const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization

  console.log("AUTH HEADER:", authHeader)

  if (!authHeader) {
    return res.status(401).json({ msg: "No token, authorization denied" })
  }

  const parts = authHeader.split(" ")

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ msg: "Invalid token format" })
  }

  const token = parts[1]

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = {id:decoded.id,role:decoded.role}
    next()

  } catch (err) {
    console.error("JWT Error:", err.message)
    return res.status(401).json({ msg: "Token is not valid" })
  }
}

module.exports = authMiddleware
