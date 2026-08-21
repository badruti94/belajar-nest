import { Request } from 'express';

export interface RequestWithUser extends Request {
  user?: {
    id: number;
    role: string;
  };
}

export interface JwtPayload {
  sub: number;
  role: string;
}
