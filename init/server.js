const mongoose = require("mongoose");

const { blogs: sampleBlogs } = require('./data');

const blogs = require("../models/schema");

main().then(() => {
    console.log("connection successfully established")
}).catch(err => console.log(err));


async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/blogs');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const initDB = async () => {
    await blogs.deleteMany({});
    await blogs.insertMany(sampleBlogs);
    console.log("Sample data inserted successfully");
} 

initDB().catch(err => console.log(err));

