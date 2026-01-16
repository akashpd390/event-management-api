
/** 
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 3
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: email@mail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 6
 *                 example: 12345678
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User registered successfully"
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: 64f1a9c2e123456789abcd12
 *                     name:
 *                       type: string
 *                       example: John Doe
 *                     email:
 *                       type: string
 *                       example: email@mail.com
 *       400:
 *         description: Validation error
 */

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *             schema:
 *                  type: object
 *                  required:
 *                      - email
 *                      - password
 *                  properties:
 *                      email:
 *                          type: string
 *                          format: email
 *                          example: email@mail.com
 *                      password:
 *                          type: string
 *                          format: password
 *                          example: 12345678
 *     responses:
 *       200:
 *         description: Login successful
 *         headers:
 *              Authorization:
 *                  description: bearer token access
 *                  schema:
 *                       type: string 
 *                       example: Bearer hjsdfak918274hjsdf7891234jdks9782134
 *              
 *         content: 
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          message: 
 *                              type: string
 *                              example: "login succesful"
 *                          user:
 *                              type: object
 *                              properties:
 *                               message: 
 *                                 type: string
 *                                 example: "login succesful"
 *                                 
 *                              
 *       401:
 *         description: Invalid credentials
 */
