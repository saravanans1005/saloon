import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { services as fallback } from '@/lib/data';
export async function GET() {
  try { const rows = await prisma.service.findMany({ where: { active: true }, orderBy: { price: 'asc' } }); return NextResponse.json(rows.length ? rows : fallback); }
  catch { return NextResponse.json(fallback); }
}
