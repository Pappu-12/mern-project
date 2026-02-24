module.exports = (req, res, next) => {
  console.log("role:", req.user.role)

  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Admin access only" })
  }

  next()
}
