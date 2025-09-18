const mongoose = require("mongoose");
const categoryTypeSchema = new mongoose.Schema({
  typeName: { type: String, required: true },
  isDeleted: { type: Boolean, default: false },
});
module.exports = mongoose.model("CategoryType", categoryTypeSchema);
