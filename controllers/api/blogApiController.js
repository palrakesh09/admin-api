const Blog = require("../../models/Blog");

exports.getBlogs = async (req, res) => {
  const blogs = await Blog.find()
    .populate("category")
    .populate("subcategory")
    .populate("extraCategory");

  res.json({ success: true, data: blogs });
};

exports.getBlog = async (req, res) => {
  const blog = await Blog.findById(req.params.id)
    .populate("category")
    .populate("subcategory")
    .populate("extraCategory");

  res.json({ success: true, data: blog });
};

exports.createBlog = async (req, res) => {
  const blog = await Blog.create(req.body);
  res.json({ success: true, data: blog });
};

exports.updateBlog = async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json({ success: true, data: blog });
};

exports.deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Deleted" });
};