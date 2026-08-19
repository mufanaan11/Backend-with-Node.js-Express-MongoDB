import { z } from 'zod';

export const transactionSchema = z.object({
  title: z.string().min(1, 'title is required'),
  amount: z.number({ invalid_type_error: 'amount must be a number' }),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, 'category is required'),
  date: z.string().optional()
});

export const updateTransactionSchema = transactionSchema.partial();
