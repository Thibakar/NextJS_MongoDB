import connectMongoo from "../../../database/connectMongo";
import PostModel from "../../../models/postModel";

export async function POST(req) {
  try {
    await connectMongoo();
    const payload = await req.json();
    const newPost = await PostModel.create(payload);
    return Response.json({
      type: "success",
      status: 200,
      message: "Post created successfully!",
      data: newPost,
    });
  } catch (error) {
    return Response.json(
      {
        type: "error",
        message:
          error instanceof Error ? error.message : "Failed to create post",
      },
      { status: 500 },
    );
  }
}
