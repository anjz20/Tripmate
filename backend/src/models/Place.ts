import mongoose, { Schema, Document } from 'mongoose';

export interface IPlace extends Document {
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
  category: string;
  address: string;
  images: string[];
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  rating: number;
  reviewCount: number;
  openingHours: string;
  entryFee: string;
  bestTime?: string;
  isActive: boolean;
}

const PlaceSchema = new Schema<IPlace>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    subtitle: { type: String },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    address: { type: String, required: true },
    images: { type: [String], default: [] },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    rating: { type: Number, default: 4.5 },
    reviewCount: { type: Number, default: 0 },
    openingHours: { type: String, default: '06:00 – 18:00' },
    entryFee: { type: String, default: 'Free entry' },
    bestTime: { type: String, default: 'Morning' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

PlaceSchema.index({ location: '2dsphere' });

export const PlaceModel = mongoose.model<IPlace>('Place', PlaceSchema);
