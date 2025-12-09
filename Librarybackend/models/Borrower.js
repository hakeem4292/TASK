
const mongoose = require("mongoose");

const borrowerSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    status: {
      type: String,
      enum: ["ACTIVE", "BLOCKED"],
      default: "ACTIVE",
    },

   
    borrowedBooks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      }
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Borrower", borrowerSchema);
