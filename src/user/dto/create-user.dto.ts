import z from 'zod/v3';

export const createUserSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['admin', 'user']).default('user'),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
