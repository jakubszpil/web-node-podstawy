import express from "express";

import { PostsController } from "./posts.js";

const app = express();

app.use(express.static("public"));

// posts
app.get("/posts", PostsController.getAllPosts);
app.get("/posts/:id", PostsController.getPostById);

app.listen(3000);
