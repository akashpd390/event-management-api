
import { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../utils/jwt.utils';

// interface RequestBody extends Request {
//     userId: string;
// }

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1];

    console.log(req.headers.authorization);
    if (!token) {
        res.status(401).json({ message: 'token not found' });
        return;
    }

    const decodedToken = verifyToken(token);
    if (!decodedToken) {
        res.status(401).json({ message: 'token not valid' });
        return;
    }


    req.userId = decodedToken.id;

    console.log('userId', req.userId);
    next();

}

export { authMiddleware, };