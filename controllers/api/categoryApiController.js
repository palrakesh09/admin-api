const Category = require("../../models/Category");

exports.getCategories = async (req, res) => {
  const data = await Category.find();
  res.json({ success: true, data });
};

exports.createCategory = async (req, res) => {
  const data = await Category.create(req.body);
  res.json({ success: true, data });
};