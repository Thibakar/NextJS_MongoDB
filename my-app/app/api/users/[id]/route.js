import connectMongoo from "../../../../database/connectMongo";
import UserModel from "../../../../models/userModel";


export async function GET(req, { params }) {
  const { id } = await params;

  await connectMongoo();
  const user = await UserModel.findOne({_id: id});

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  return Response.json(user);
}
