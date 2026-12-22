import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { Resend } from 'resend';
const schema = z.object({ customer: z.string().trim().min(2).max(80), phone: z.string().trim().min(8).max(20), email: z.string().email().optional().or(z.literal('')), service: z.string().min(1), barber: z.string().min(1), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), time: z.string().regex(/^\d{2}:\d{2}$/), notes: z.string().max(500).optional() });
export async function POST(req: NextRequest) {
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: 'Please check the booking details.' }, { status: 400 });
    const data = parsed.data; const date = new Date(`${data.date}T00:00:00.000Z`);
    if (Number.isNaN(date.getTime()) || date < new Date(new Date().toISOString().slice(0,10) + 'T00:00:00.000Z')) return NextResponse.json({ error: 'Choose a current or future date.' }, { status: 400 });
    const [service, selectedBarber] = await Promise.all([prisma.service.findUnique({ where: { name: data.service } }), data.barber === 'Any available barber' ? prisma.barber.findFirst({ where: { active: true }, orderBy: { name: 'asc' } }) : prisma.barber.findUnique({ where: { name: data.barber } })]);
    const barber = selectedBarber;
    if (!service || !barber || !service.active || !barber.active) return NextResponse.json({ error: 'That service or barber is unavailable.' }, { status: 404 });
    const existing = await prisma.booking.findFirst({ where: { barberId: barber.id, date, time: data.time, status: 'CONFIRMED' } });
    if (existing) return NextResponse.json({ error: 'That slot has just been booked. Please choose another time.' }, { status: 409 });
    const booking = await prisma.booking.create({ data: { customer: data.customer, phone: data.phone, email: data.email || null, serviceId: service.id, barberId: barber.id, date, time: data.time, notes: data.notes } , include: { service: true, barber: true } });
    if (data.email && process.env.RESEND_API_KEY && process.env.BOOKING_FROM_EMAIL) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({ from: process.env.BOOKING_FROM_EMAIL, to: data.email, subject: 'Your Surya Saloon appointment is confirmed', html: `<div style="font-family:Arial;color:#17130e"><h1>You're in. See you soon!</h1><p>Hi ${data.customer.replace(/[<>]/g,'')}, your appointment request is confirmed.</p><p><b>${booking.service.name}</b> with <b>${booking.barber.name}</b><br/>${data.date} at ${data.time}<br/>₹${booking.service.price}</p><p>Surya Saloon</p></div>` });
    }
    return NextResponse.json({ message: "You're in. See you soon!", booking: { id: booking.id, service: booking.service.name, barber: booking.barber.name, date: data.date, time: data.time } }, { status: 201 });
  } catch { return NextResponse.json({ error: 'Booking could not be completed. Please try again.' }, { status: 500 }); }
}
