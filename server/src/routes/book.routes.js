import { Router } from "express";
import {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} from "../controllers/index.js";
import { requiredFields, trimBodyObject } from "../middlewares/index.js";

const bookRouter = Router();

// ╔════════════════════════════╗
// ║     Create Book (POST)     ║
// ╚════════════════════════════╝
bookRouter.post(
  "/",
  trimBodyObject,
  requiredFields([
    "bookName",
    "bookTitle",
    "author",
    "sellingPrice",
    "publishDate",
  ]),
  createBook
);

// ╔═════════════════════════════╗
// ║     Get All Books (GET)     ║
// ╚═════════════════════════════╝
bookRouter.get("/", getAllBooks);

// ╔══════════════════════════════╗
// ║     Get Book by ID (GET)     ║
// ╚══════════════════════════════╝
bookRouter.get("/:id", getBookById);

// ╔═══════════════════════════╗
// ║     Update Book (PUT)     ║
// ╚═══════════════════════════╝
bookRouter.put("/:id", trimBodyObject, updateBook);

// ╔══════════════════════════════╗
// ║     Delete Book (DELETE)     ║
// ╚══════════════════════════════╝
bookRouter.delete("/:id", deleteBook);

export { bookRouter };
