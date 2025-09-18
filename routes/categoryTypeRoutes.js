const express = require("express");
const {
  createCategoryType,
  getCategoryTypes,
  getCategoryType,
  updateCategoryType,
  deleteCategoryType,
} = require("../controllers/categoryTypeController");
const router = express.Router();

router.post("/addcategorytype", createCategoryType);
router.get("/allcategorytypes", getCategoryTypes);
router.get("/categorytype/:id", getCategoryType);
router.put("/editcategorytype/:id", updateCategoryType);
router.put("/deletecategorytype/:id", deleteCategoryType);
module.exports = router;
