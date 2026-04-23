const express = require("express");
const router = express.Router();

const controller = require("../../controllers/api/blogApiController");

router.get("/", controller.getBlogs);
router.get("/:id", controller.getBlog);
router.post("/", controller.createBlog);
router.put("/:id", controller.updateBlog);
router.delete("/:id", controller.deleteBlog);

module.exports = router;