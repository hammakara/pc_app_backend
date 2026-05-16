import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    brand: String,
    category: {
      type: String,
      enum: [
        "CPU",
        "GPU",
        "RAM",
        "SSD",
        "HDD",
        "Motherboard",
        "PSU",
        "Case",
        "Monitor",
        "Other",
      ],
      default: "Other",
    },
    price: Number,
    stock: Number,
    description: String,

    // NEW FIELD 👇
    image: String,
  },
  { timestamps: true },
);

export default mongoose.model("products", productSchema);
