

/**
 * @openapi
 * /api/events:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - date
 *               - location
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 3
 *                 example: Tech Meetup
 *               description:
 *                 type: string
 *                 minLength: 10
 *                 example: A meetup for tech enthusiasts
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2025-01-25
 *               location:
 *                 type: string
 *                 example: San Francisco
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Event image (jpg, jpeg, png)
 *     responses:
 *       201:
 *         description: Event registered successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */



/**
 * @openapi
 * /api/events:
 *   get:
 *     summary: Fetch all events
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Events fetched successfully
 *       500:
 *         description: Internal server error
 */


/**
 * @openapi
 * /api/events/{id}:
 *   get:
 *     summary: Fetch event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1a9c2e123456789abcd12
 *     responses:
 *       200:
 *         description: Event fetched successfully
 *       404:
 *         description: Event not found
 *       400:
 *         description: Invalid event ID
 */


/**
 * @openapi
 * /api/events/{id}:
 *   delete:
 *     summary: Delete an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Event not found
 */


/**
 * @openapi
 * /api/events/{id}:
 *   put:
 *     summary: Update an existing event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1a9c2e123456789abcd12
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 3
 *               description:
 *                 type: string
 *                 minLength: 10
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2025-02-01
 *               location:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Updated event image
 *               userId:
 *                 type: string
 *                 description: Event owner ID
 *     responses:
 *       200:
 *         description: Event updated successfully
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Event not found
 */


/**
 * @openapi
 * /api/events/{id}/attendees:
 *   get:
 *     summary: Fetch event attendees
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Attendees fetched successfully
 *       404:
 *         description: Event not found
 */


/**
 * @openapi
 * /api/events/{id}/attend:
 *   post:
 *     summary: Attend an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successfully attending the event
 *       400:
 *         description: Already attending or event not found
 *       401:
 *         description: Unauthorized
 */


/**
 * @openapi
 * /api/events/{id}/unattend:
 *   post:
 *     summary: Unattend an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successfully unattended the event
 *       400:
 *         description: Not attending the event
 *       404:
 *         description: Event not found
 */
