import { model, models, Schema } from "mongoose";

const postSchema = new Schema(
  {
    name: { type: String, required: true },
    username: { type: String, required: true },
    email: { type: String, required: true },
    post: { type: String },
    comment: { type: String },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
    strict: false,
  },
);

const PostModel = models.Post || model("Post", postSchema);

export default PostModel;
