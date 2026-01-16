
import { Request, Response } from "express"
import EventModel from "../models/event.model";

import { z } from "zod";
import mongoose from "mongoose";
// import { RequestBody } from "../middleware/auth.middleware";




const eventSchema = z.object({
    name: z.string().min(3, "Name of event must be at least 3 characters long"),
    description: z.string().min(10, "Description of event must be at least 10 characters long"),
    date: z.string().refine((date) => {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        return dateRegex.test(date);
    }, "Date must be in YYYY-MM-DD format"),
    location: z.string().min(3, "Location of event must be at least 3 characters long"),
});

type Event = z.infer<typeof eventSchema>;

const updateEventSchema = z.object({
    name: z.string().min(3, "Name of event must be at least 3 characters long").optional(),
    description: z.string().min(10, "Description of event must be at least 10 characters long").optional(),
    date: z.string().refine((date) => {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        return dateRegex.test(date);
    }, "Date must be in YYYY-MM-DD format").optional(),
    userId: z.string(),
    location: z.string().min(3, "Location of event must be at least 3 characters long").optional(),
    imageUrl: z.string().url().nullable().optional()
});

type UpdateEvent = z.infer<typeof updateEventSchema>;

const registerEvent = async (req: Request, res: Response) => {
    try {
        const event: Event = eventSchema.parse(req.body);
        const userId = req.userId;
        const newEvent = new EventModel(event);
        if (!userId){
            res.status(401).json({message: "unAuthoprizes userid not found"});
            return;
        }
        newEvent.createdBy = new mongoose.Types.ObjectId(req.userId);
        newEvent.imageUrl = req.file?.path ?? null;
        await newEvent.save();


        res.status(201).json({ messgae: "Event register succesfully", event: newEvent });
        return;

    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ message: "Bad Request", error: error.errors });
            return;
        }

        res.status(500).json({ message: "Internal Server error" })
    }
}

const fetchEvent = async (req: Request, res: Response) => {
    try {
        const events = await EventModel.find();
        res.status(200).json({ message: "Event fetched successfully", events });
        return;
    } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
        return;
    }
}

const fetchEventById = async (req: Request, res: Response) => {
    try {
        const eventId = req.params.id;

        const event = await EventModel.findById(eventId);
        if (!event) {
            res.status(404).json({ message: "Event not found" });
            return;
        }
        res.status(200).json({ message: "Event fetched successfully", event });
    } catch (error) {

        if (error instanceof mongoose.Error.CastError) {
            res.status(400).json({ message: "Event not Found", error: error.message });
            return;
        }
        res.status(500).json({ message: "Internal Server error", error: error });
        return;
    }
}

const deleteEventById = async (req: Request, res: Response) => {
    try {
        const eventId = req.params.id;
        const userId = req.userId;


        if (!userId) {
            res.status(401).json({ message: "user not found" });
            return;
        }

        const event = await EventModel.findById(eventId);
        if (!event) {
            res.status(404).json({ message: "Event not found" });
            return;
        }
        if (event.createdBy.toString() !== userId) {
            res.status(403).json({ message: "You are not authorized to delete this event" });
            return;
        }

        // TODO : restrict deletion if event has attendees
        // if (event.attendes.length > 0) {
        //     res.status(400).json({ message: "Event cannot be deleted as it has attendees" });
        //     return;
        // }
        const deletedEvent = await EventModel.findByIdAndDelete(eventId);

        res.status(200).json({ message: "Event deleted successfully", event: deletedEvent });
    } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
        return;
    }
}

const editEventById = async (req: Request, res: Response) => {
    try {
        const eventId = req.params.id;
        const eventData: UpdateEvent = updateEventSchema.parse(req.body);
        const event = await EventModel.findById(eventId);
        if (!event) {
            res.status(404).json({ message: "Event not found" });
            return;
        }
        if (event.createdBy.toString() !== eventData.userId) {
            res.status(403).json({ message: "You are not authorized to update this event" });
            return;
        }
        if (req.file?.path) {
            eventData.imageUrl = req.file.path; // Cloudinary file path
        }


        const updatedEvent = await EventModel.findByIdAndUpdate(eventId, eventData, { new: true });
        if (!updatedEvent) {
            res.status(404).json({ message: "Event not found" });
            return;
        }
        res.status(200).json({ message: "Event updated successfully", event: updatedEvent });
        return;

    } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
        return;
    }
}

const fetchAttendees = async (req: Request, res: Response) => {
    try {
        const eventId = req.params.id;
        const event = await EventModel.findById(eventId).populate("attendees");
        if (!event) {
            res.status(404).json({ message: "Event not found" });
            return;
        }
        res.status(200).json({ message: "Attendees fetched successfully", attendees: event.attendees });
        return;
    } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
        return;
    }
}

const attendEvent = async (req: Request, res: Response) => {
    try {
        if (!req.userId) {
            res.status(401).json({ message: "Unauthorized" });
            return;
        }

        const event = await EventModel.findOneAndUpdate(
            {
                _id: req.params.id,
                attendees: { $ne: req.userId }, // prevent duplicates
            },
            {
                $addToSet: { attendees: req.userId }, // add only if not exists
            },
            { new: true }
        );

        if (!event) {
            res.status(400).json({
                message: "Event not found or already attending",
            });
            return;
        }

        res.status(200).json({
            message: "You are now attending this event",
            event,
        });
        return;
    } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
        return;
    }
};



const unattendEvent = async (req: Request, res: Response) => {
    try {
        const eventId = req.params.id;
        const userId = req.userId!;

        const event = await EventModel.findById(eventId);
        if (!event) {
            res.status(404).json({ message: "Event not found" });
            return;
        }

        const isAttending = event.attendees.some(
            (attendee) => attendee.toString() === userId
        );

        if (!isAttending) {
            res.status(400).json({ message: "You are not attending this event" });
            return;
        }

        event.attendees = event.attendees.filter(
            (attendee) => attendee.toString() !== userId
        );

        await event.save();

        res.status(200).json({
            message: "You are no longer attending this event",
            event,
        });
        return;
    } catch (error) {
        res.status(500).json({ message: "Internal Server error" });
        return;
    }
};

export {
    deleteEventById,
    registerEvent,
    fetchEvent,
    fetchEventById,
    editEventById,
    fetchAttendees,
    attendEvent,
    unattendEvent
};