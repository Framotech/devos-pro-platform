import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdmin } from '@/lib/auth';
import connectDB from '@/lib/db';
import Testimonial from '@/models/Testimonial';

const testimonialSchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required'),
    role: z.string().trim().min(1, 'Role is required'),
    company: z.string().trim().optional().default(''),
    quote: z.string().trim().optional(),
    message: z.string().trim().optional(),
    rating: z.coerce.number().int().min(1).max(5).default(5),
    avatar: z.string().trim().optional().default(''),
  })
  .refine((data) => Boolean(data.message || data.quote), {
    message: 'Testimonial message is required',
    path: ['message'],
  });

export async function GET() {
  try {
    await connectDB();
    const filter = (await isAdmin()) ? {} : { approved: true };
    const items = await Testimonial.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json(items);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const parsed = testimonialSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const { name, role, company, quote, message, rating, avatar } = parsed.data;
    const item = await Testimonial.create({
      name,
      role,
      company,
      message: (message || quote || '').trim(),
      rating,
      avatar,
      approved: false,
      featured: false,
      order: 0,
    });
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 });
  }
}
