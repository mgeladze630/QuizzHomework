const connectToDatabase = require("./config/db");

const Author = require("./models/Author");
const Book = require("./models/Book");
const User = require("./models/User");

const start = async () => {
    await connectToDatabase();

    try {


        const author = new Author({
            fullName: "J.R.R Tolkien",
            bio: "Famous fantasy writer",
            birthYear: 1892,
            country: "UK"
        });

        await author.save();

        console.log("Author Saved");



        const book = new Book({
            title: "The Hobbit",
            author: author._id,
            genres: ["Fantasy"],
            pageCount: 310,

            reviews: [
                {
                    reviewerName: "Nika",
                    rating: 5,
                    comment: "Amazing Book"
                }
            ]
        });

        await book.save();

        console.log("Book Saved");



        const user = new User({
            username: "nika123",
            email: "nika@gmail.com",
            membership: "vip",
            age: 20,
            borrowedBooks: [book._id]
        });

        await user.save();

        console.log("User Saved");



        const foundUser = await User.findOne({ username: "nika123" })
            .populate("borrowedBooks");

        console.log(foundUser);



        const wrongBook = new Book({
            title: "Wrong Book",
            author: author._id,
            pageCount: 100,
            reviews: [
                {
                    reviewerName: "Test",
                    rating: 6,
                    comment: "Bad rating"
                }
            ]
        });

        await wrongBook.save();

    } catch (error) {
        console.log("Validation Error:");
        console.log(error.message);
    }
};

start();