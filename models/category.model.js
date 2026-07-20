const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    slug: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

categorySchema.pre("save", function () {
  this.slug = this.name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
});

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;