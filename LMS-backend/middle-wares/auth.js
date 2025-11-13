//simple demo, teacher with id 1
module.exports = (req, res, next) => {
  req.user = {
    id: 1,
    role: "teacher",
  };
  next();
};