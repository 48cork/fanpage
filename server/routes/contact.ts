import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/index';
import { contacts } from '../db/schema';
import { contactSchema } from '../../shared/schemas';

const router = Router();

router.post('/', async (req, res) => {
  try {
    // Validate request body with Zod
    const validatedData = contactSchema.parse(req.body);

    // Insert into database using Drizzle
    const result = await db.insert(contacts).values({
      name: validatedData.name,
      email: validatedData.email,
      subject: validatedData.subject,
      message: validatedData.message,
    }).returning();

    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: result[0],
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors,
      });
    }

    console.error('Error submitting contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const allContacts = await db.select().from(contacts);
    res.json({
      success: true,
      data: allContacts,
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
});

export default router;
