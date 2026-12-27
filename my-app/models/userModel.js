import { model, models, Schema } from "mongoose";

const userSchema = new Schema({}, { strict: false });

const UserModel = models.User || model("User", userSchema);
export default UserModel;
