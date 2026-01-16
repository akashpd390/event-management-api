import { Request, Response } from 'express';


const docsController = (req : Request, res : Response) => {

    res.status(200).json({
        message: "Welcome to the Express TypeScript API!",
        documentation: [
            {
                name: "Auth",
                url: "/api/auth",
                description: "Authentication routes for login and registration",
                endpoints: [
                    {
                        method: "POST",
                        url: "/api/auth/login",
                        description: "Login user",
                    },
                    {
                        method: "POST",
                        url: "/api/auth/register",
                        description: "Register user",
                    },
                    
                ],
            },
            {
                name: "Events",
                url: "/api/events",
                description: "Event management routes for creating, editing, and attending events",
                endpoinats: [
                    {
                        method: "GET",
                        url: "/api/events",
                        description: "Fetch all events",
                    },
                    {
                        method: "GET",
                        url: "/api/events/:id",
                        description: "Fetch event by ID",
                    },
                    {
                        method: "POST",
                        url: "/api/events",
                        description: "Create a new event",
                    },
                    {
                        method: "PUT",
                        url: "/api/events/:id",
                        description: "Edit an existing event by ID",
                    },
                    {
                        method: "POST",
                        url: "/api/events/:id/attend",
                        description: "Attend an event by ID",
                    },
                    {
                        method: "POST",
                        url: "/api/events/:id/unattend",
                        description: "Unattend an event by ID",
                    },
                    {
                        method: "GET",
                        url: "/api/events/:id/attendees",
                        description: "Fetch attendees of an event by ID",
                    }
                ]
            },
            {
                name: "Docs",
                url: "/api/docs",
                description: "Documentation for the API",
                endpoints: [
                    {
                        method: "GET",
                        url: "/api/docs",
                        description: "Fetch API documentation",
                    },
                ],
            },
        ],
    });
    return; 

}


export { docsController };