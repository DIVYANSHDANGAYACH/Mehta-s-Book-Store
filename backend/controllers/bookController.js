import { makeId, readCollection, writeCollection } from "../utils/jsonStore.js";

const getAllBooks = async (req, res) => {
  const books = await readCollection("books");
  return res.json({ books });
};

const getBookById = async (req, res) => {
  const books = await readCollection("books");
  const book = books.find((item) => item.id === req.params.id);
  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }
  return res.json({ book });
};

const createBook = async (req, res) => {
  const { title, author, price, rating, category, description, image, featured, trending } = req.body;
  if (!title || !author || price === undefined || !category || !image) {
    return res.status(400).json({ message: "title, author, price, category, and image are required." });
  }

  const books = await readCollection("books");
  const id = req.body.id || makeId();
  if (books.some((item) => item.id === id)) {
    return res.status(409).json({ message: "Book id already exists." });
  }

  const nextBook = {
    id,
    title,
    author,
    price: Number(price),
    rating: Number(rating || 0),
    category,
    description: description || "",
    image,
    featured: Boolean(featured),
    trending: Boolean(trending),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  books.push(nextBook);
  await writeCollection("books", books);
  return res.status(201).json({ message: "Book created.", book: nextBook });
};

const updateBook = async (req, res) => {
  const books = await readCollection("books");
  const index = books.findIndex((item) => item.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Book not found." });
  }

  books[index] = {
    ...books[index],
    ...req.body,
    price: req.body.price !== undefined ? Number(req.body.price) : books[index].price,
    rating: req.body.rating !== undefined ? Number(req.body.rating) : books[index].rating,
    updatedAt: new Date().toISOString()
  };

  await writeCollection("books", books);
  return res.json({ message: "Book updated.", book: books[index] });
};

const deleteBook = async (req, res) => {
  const books = await readCollection("books");
  const nextBooks = books.filter((item) => item.id !== req.params.id);
  if (nextBooks.length === books.length) {
    return res.status(404).json({ message: "Book not found." });
  }
  await writeCollection("books", nextBooks);
  return res.json({ message: "Book deleted." });
};

export { getAllBooks, getBookById, createBook, updateBook, deleteBook };
