const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  productCode: { type: String, required: true },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  categoryName: { type: String, required: true },
  variantName: { type: String },
  variantId: { type: mongoose.Schema.Types.ObjectId, ref: "Variant" },
  description: { type: String },
  sareeSize: { type: Number },
  blouseSize: { type: Number },
  weight: { type: Number },
  materialAndCare: { type: String },
  stock: { type: Number, required: true, default: 0 },
  sizeAndFit: { type: String, default: "FREE SIZE" },
  actualPrice: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: function (v) {
        return v >= 0 && v <= 999999;
      },
      message: (props) => `${props.value} is not a valid price!`,
    },
  },
  sellingPrice: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: function (v) {
        return v >= 0 && v <= 999999;
      },
      message: (props) => `${props.value} is not a valid price!`,
    },
  },
  tags: [{ type: String }],
  tax: { type: Number },
  color: { type: String },
  availability: { type: Boolean, default: true },
  images: [{ type: String }],
  isDeleted: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

productSchema.pre("save", function (next) {
  if (this.sellingPrice > this.actualPrice) {
    next(new Error("Selling price cannot be greater than actual price"));
  }
  next();
});

module.exports = mongoose.model("Product", productSchema);
