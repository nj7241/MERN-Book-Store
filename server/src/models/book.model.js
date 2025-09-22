import { Schema, model } from "mongoose";

// ╔═════════════════════╗
// ║     User Schema     ║
// ╚═════════════════════╝
const bookSchema = new Schema(
  {
    bookName: {
      type: String,
      required: [true, "Book name is required."],
    },

    bookTitle: {
      type: String,
      required: [true, "Book title is required."],
    },

    author: {
      type: String,
      required: [true, "Book author is required."],
    },

    sellingPrice: {
      type: String,
      required: [true, "Book selling price is required."],
    },

    publishDate: {
      type: Date,
      required: [true, "Book publish date is required."],
    },
  },
  { timestamps: true, versionKey: false }
);

export const BookModel = model("Book", bookSchema);
