import connectMongoo from "../../../database/connectMongo";
import UserModel from "../../../models/userModel";

export async function GET(req) {
  const query = req.nextUrl.searchParams.get("q");
  try {
    await connectMongoo();

    const userData = query
      ? await UserModel.find({
          $or: [
            { firstName: new RegExp(query, "i") },
            { maidenName: new RegExp(query, "i") },
            { lastName: new RegExp(query, "i") },
          ],
        })
      : await UserModel.find({});
    return Response.json(userData);
  } catch (error) {
    return Response.json({
      messsage: error,
    });
  }
}
