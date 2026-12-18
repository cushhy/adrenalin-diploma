import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        pricePerDay: { type: Number, required: true },
        year: Number,
        imageUrl: String,
        description: String,
    },
    { timestamps: true }
);

export default mongoose.model('Car', carSchema);