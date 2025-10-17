import { model, models, Schema } from "mongoose";

const UserSchma = new Schema(
  {
    username: { type: String },
    email: { type: String },
  },
  {
    timestamps: true,
  }
);

const UserModel = models.User || model("User", UserSchma);

export default UserModel;
