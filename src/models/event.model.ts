
import { Schema, model } from 'mongoose';
import { number } from 'zod';


const eventSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  attendees: [{
    type: Schema.Types.ObjectId,
    ref: "User"
  }],
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,

  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
},
  { timestamps: true }
);

const EventModel = model('Event', eventSchema);
export default EventModel;