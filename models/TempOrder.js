const mongoose = require("mongoose");

const tempOrderSchema = new mongoose.Schema({
  orderData: {
    type: Object,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 3600,
  },
});

module.exports = mongoose.model("TempOrder", tempOrderSchema);
