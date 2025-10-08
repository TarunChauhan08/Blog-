import { Schema, model, Document } from "mongoose";
export interface IBlog extends Document {
  title: string;
  author: string;
  description: string;
}
const blogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);
export default model<IBlog>("Blog", blogSchema);
