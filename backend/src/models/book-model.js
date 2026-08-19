import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please Provide Book title"],
            trim: true,
            maxLength:[100, "Title cannot exceed 100 characters"],
        },
        author: {
            type: String,
            required: [true, "Please Provide Book author"],
            trim: true,
        },
        year: {
            type : Number,
            required: [true, "Please Provide Book title"],
            min: [2000, "Publication year cannot be less then 2000"],
            max: [
                new Date().getFullYear(),
                "Publication year cannot exceed current year",
            ],
        },
    },
    {timestamps: true}
)

export default mongoose.model("Book", BookSchema);