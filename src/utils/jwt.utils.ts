
import jwt from 'jsonwebtoken';

interface DecodedToken extends jwt.JwtPayload {
  id: string; 
  iat: number;
  exp: number;  
}

const generateToken = ( id: string ) : string => {
  // Simulate token generation logic
  const SECRET = process.env.JWT_SECRET as string;
    if (!SECRET) {
      throw new Error('JWT_SECRET environment variable is not defined');
    }
    const token = jwt.sign({ id: id }, SECRET , { expiresIn: '7d' });

    return token;
}



const verifyToken = (token: string) : DecodedToken | null => {

  const SECRET = process.env.JWT_SECRET as string;

    if (!SECRET) {  
      throw new Error('JWT_SECRET environment variable is not defined');
    }
    try {
        const decoded = jwt.verify(token, SECRET);
        return decoded as DecodedToken;
    } catch (error) {
        return null;

    }
}


export { generateToken, verifyToken };