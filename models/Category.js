const mongoose = require("mongoose");
const categorySchema = new mongoose.Schema({
  categoryName: { type: String, required: true },
  categoryTypeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "CategoryType",
    required: true,
  },
  categoryTypeName: { type: String, required: true },
  categotyImage: { type: String, required: true },
  isDeleted: { type: Boolean, default: false },
});
module.exports = mongoose.model("Category", categorySchema);
