import posts from "../db/posts.json" with { type: "json" };

export class PostsService {
  static async findAll() {
    return posts;
  }

  static async findUnique(id) {
    return posts.find((post) => post.id === id);
  }

  static async create() {
    //
  }

  static async update() {
    //
  }

  static async delete() {
    //
  }
}

export class PostsController {
  static async getAllPosts(request, response) {
    const posts = await PostsService.findAll();

    return response.json(posts);
  }

  static async getPostById(request, response) {
    const id = parseInt(request.params.id, 10);
    const post = await PostsService.findUnique(id);

    if (post) {
      return response.json(post);
    }

    return response.sendStatus(404);
  }
}
