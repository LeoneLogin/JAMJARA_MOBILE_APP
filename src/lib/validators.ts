import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(4, 'Mot de passe trop court'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Nom trop court').optional(),
  email: z.string().email('Email invalide'),
  password: z.string().min(4, 'Mot de passe trop court'),
  role: z.enum(['CANDIDATE', 'COMPANY', 'ENTERPRISE']).optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Email invalide'),
});

export const resendPasswordSchema = z.object({
  email: z.string().email('Email invalide'),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().min(1, 'Token invalide'),
    newPassword: z.string().min(4, 'Mot de passe trop court'),
    confirmPassword: z.string().min(4, 'Mot de passe trop court'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Les mots de passe ne correspondent pas',
    path: ['confirmPassword'],
  });
