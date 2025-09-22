import { BookModel } from "../models/book.model.js";

// ╔════════════════════════════╗
// ║     Create Book (POST)     ║
// ╚════════════════════════════╝
export const createBook = async (req, res) => {
  try {
    const { bookName, bookTitle, author, sellingPrice, publishDate } = req.body;

    const newBook = await BookModel.create({
      bookName,
      bookTitle,
      author,
      sellingPrice,
      publishDate,
    });

    return res.status(201).json({
      success: true,
      message: "Book created successfully.",
      data: { book: newBook },
    });
  } catch (error) {
    console.error("Error in create book controller: ", error);

    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: errors,
      });
    }

    return res.status(500).json({
      success: false,
      message: "An error occurred while creating the book.",
    });
  }
};

// ╔═════════════════════════════╗
// ║     Get All Books (GET)     ║
// ╚═════════════════════════════╝
export const getAllBooks = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      author,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { bookName: { $regex: search, $options: "i" } },
        { bookTitle: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
      ];
    }

    if (author) {
      query.author = { $regex: author, $options: "i" };
    }

    const sort = {};
    sort[sortBy] = sortOrder === "desc" ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const books = await BookModel.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const totalBooks = await BookModel.countDocuments(query);
    const totalPages = Math.ceil(totalBooks / parseInt(limit));

    return res.status(200).json({
      success: true,
      message: "Books retrieved successfully.",
      data: {
        books,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalBooks,
          hasNextPage: parseInt(page) < totalPages,
          hasPrevPage: parseInt(page) > 1,
        },
      },
    });
  } catch (error) {
    console.error("Error in get all books controller: ", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while retrieving books.",
    });
  }
};

// ╔══════════════════════════════╗
// ║     Get Book by ID (GET)     ║
// ╚══════════════════════════════╝
export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await BookModel.findById(id);

    if (!book) {
      console.error("Book not found with the provided ID.");
      return res.status(404).json({
        success: false,
        message: "Book not found with the provided ID.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book retrieved successfully.",
      data: { book },
    });
  } catch (error) {
    console.error("Error in get book by ID controller: ", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID format.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "An error occurred while retrieving the book.",
    });
  }
};

// ╔═══════════════════════════╗
// ║     Update Book (PUT)     ║
// ╚═══════════════════════════╝
export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { bookName, bookTitle, author, sellingPrice, publishDate } = req.body;

    const updateData = {};
    if (bookName !== undefined) updateData.bookName = bookName;
    if (bookTitle !== undefined) updateData.bookTitle = bookTitle;
    if (author !== undefined) updateData.author = author;
    if (sellingPrice !== undefined) updateData.sellingPrice = sellingPrice;
    if (publishDate !== undefined) updateData.publishDate = publishDate;

    const updatedBook = await BookModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedBook) {
      console.error("Book not found with the provided ID.");
      return res.status(404).json({
        success: false,
        message: "Book not found with the provided ID.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data: { book: updatedBook },
    });
  } catch (error) {
    console.error("Error in update book controller: ", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID format.",
      });
    }

    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: errors,
      });
    }

    return res.status(500).json({
      success: false,
      message: "An error occurred while updating the book.",
    });
  }
};

// ╔══════════════════════════════╗
// ║     Delete Book (DELETE)     ║
// ╚══════════════════════════════╝
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBook = await BookModel.findByIdAndDelete(id);

    if (!deletedBook) {
      console.error("Book not found with the provided ID.");
      return res.status(404).json({
        success: false,
        message: "Book not found with the provided ID.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book deleted successfully.",
      data: { book: deletedBook },
    });
  } catch (error) {
    console.error("Error in delete book controller: ", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID format.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "An error occurred while deleting the book.",
    });
  }
};
