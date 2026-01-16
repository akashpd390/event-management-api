
import { Router } from "express";
import {  attendEvent, deleteEventById, editEventById, fetchAttendees, fetchEvent, fetchEventById, registerEvent, unattendEvent, } from "../controllers/event.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { upload } from "../middleware/upload.middleware";

const eventRoute = Router();

eventRoute.get("/", fetchEvent);

eventRoute.get("/:id", fetchEventById);

eventRoute.post("/", authMiddleware, upload.single("image"), registerEvent);

eventRoute.put("/:id", authMiddleware,upload.single("image"), editEventById);

eventRoute.post("/:id/attend", authMiddleware, attendEvent);

eventRoute.post("/:id/unattend", authMiddleware, unattendEvent);

eventRoute.get("/:id/attendees",fetchAttendees);

eventRoute.delete("/:id", authMiddleware, deleteEventById);

// eventRoute.put("/upload", authMiddleware, )


export default eventRoute;