import z from 'zod/v3';

export const createUserSchema = z.object({
  name: z.string().min(3),
  role: z.string().min(1),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
