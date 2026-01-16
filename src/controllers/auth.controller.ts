import { Request, Response } from 'express';

import { z } from 'zod';
import UserModel from '../models/user.model';

import bcrypt from 'bcryptjs';

import { generateToken } from '../utils/jwt.utils';



const registerUserSchema = z.object({
  name: z.string().min(3, { message: 'Username is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
});

type User = z.infer<typeof registerUserSchema>;

const loginUserSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
});

type LoginUser = z.infer<typeof loginUserSchema>;

const login = async (req: Request, res: Response) => {
  try {
    // Simulate login logic
    const user: LoginUser = loginUserSchema.parse(req.body); // Validate request body against the schema

    // Check if the user exists in the database
    const existingUser = await UserModel.findOne({ email: user.email });

    if (!existingUser) {
      res.status(401).json({ message: 'User not found' });
      return;
    }

    // Compare the password with the hashed password in the database
    const isMatch = await bcrypt.compare(user.password, existingUser.password);

    // If the password does not match, return an error response
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    // Generate a JWT token (optional)
    const token = generateToken(existingUser._id.toString());

    // Set the token in the response header
    res.setHeader('Authorization', `Bearer ${token}`);

    // Exclude the password from the response
    const { password, ...userWithoutPassword } = existingUser.toObject(); // Exclude password from the response

    // TODO: REMOVE THE TOKKEN FROM THE RESPONSE JSON
    res.status(200).json({ message: 'Login successful', user: userWithoutPassword, });

  } catch (error) {
    if (error instanceof z.ZodError) {
      // Handle validation errors
      res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {
      res.status(500).json({ message: 'Internal server error', error: error });
    }
  }
}

const register = async (req: Request, res: Response) => {
  try {
    const user: User = registerUserSchema.parse(req.body); // Validated and typed

    const existingUser = await UserModel.findOne({ email: user.email });
    if (existingUser) {
      res.status(409).json({ message: 'User already exists' });
    } else {

      // Hash the password
      const hashedPassword = await bcrypt.hash(user.password, 8);

      // Create a new user with hashed password
      const newUser = new UserModel({
        ...user,
        password: hashedPassword,
      });

      await newUser.save();

      // Generate a JWT token (optional)
      const token = generateToken(newUser._id.toString());

      // Set the token in the response header
      res.setHeader('Authorization', `Bearer ${token}`);

      const { password, ...userWithoutPassword } = newUser.toObject(); // Exclude password from the response

      //TODO: REMOVE THE TOKKEN FROM THE RESPONSE JSON
      res.status(201).json({ message: 'User registered successfully', user: userWithoutPassword,});
    }

  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: 'Validation error', errors: error.errors });
    } else {

      res.status(500).json({ message: 'Internal server error', error });
    }
  }
};


export { login, register,  };