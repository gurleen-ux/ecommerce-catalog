import mongoose from "mongoose";

// Variant Sub Schema (Nested)
const variantSchema = new mongoose.Schema({
  sku: { type: String, required: true },
  color: String,
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 }
});

// Review Sub Schema (Nested)
const reviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  rating: { type: Number, min: 1, max: 5 },
  comment: String
});

// Main Product Schema
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    variants: [variantSchema],
    reviews: [reviewSchema],
    avgRating: { type: Number, default: 0 }
  },
  { timestamps: true }
);

// ✅ SAFE method for stock update
productSchema.methods.updateStock = function (sku, quantity) {
  const variant = this.variants.find(v => v.sku === sku);
  if (variant) {
    variant.stock += quantity;
  }
};

// ✅ FIXED pre-save hook (NO arrow function, correct next usage)
// productSchema.pre("save", function (next) {
//   try {
//     if (this.reviews.length > 0) {
//       const total = this.reviews.reduce((sum, r) => sum + r.rating, 0);
//       this.avgRating = total / this.reviews.length;
//     }
//     next(); // MUST call next()
//   } catch (error) {
//     next(error);
//   }
// });

const Product = mongoose.model("Product", productSchema);
export default Product;