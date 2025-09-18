const CategoryType = require("../models/CategoryType");

exports.createCategoryType = async (req, res) => {
  try {
    const categoryType = new CategoryType(req.body);
    await categoryType.save();
    res.status(201).json(categoryType);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getCategoryTypes = async (req, res) => {
  try {
    const categoryTypes = await CategoryType.find({ isDeleted: false });
    res.status(200).json(categoryTypes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCategoryType = async (req, res) => {
  try {
    const categoryType = await CategoryType.findById(req.params.id);
    if (!categoryType) {
      return res.status(404).json({ message: "Category type not found" });
    }
    res.status(200).json(categoryType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCategoryType = async (req, res) => {
  try {
    const categoryType = await CategoryType.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!categoryType) {
      return res.status(404).json({ message: "Category type not found" });
    }
    res.status(200).json(categoryType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteCategoryType = async (req, res) => {
  try {
    const categoryType = await CategoryType.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    if (!categoryType) {
      return res.status(404).json({ error: "Category type not found" });
    }
    res.status(200).json(categoryType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
