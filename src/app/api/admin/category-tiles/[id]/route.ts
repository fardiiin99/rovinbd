import { NextResponse } from 'next/server';
import { db, type CategoryTile } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  await db.deleteCategoryTile(id);
  return NextResponse.json({ ok: true });
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const { id } = await params;
  // Only fields that were sent: a missing one must keep its saved value, not become null.
  const patch: Partial<CategoryTile> = {};
  for (const key of ['label', 'sublabel', 'link', 'image', 'bgColor'] as const) {
    if (typeof body[key] === 'string') patch[key] = body[key];
  }
  // Position among tiles of the same kind; lower comes first.
  if (Number.isInteger(body.order)) patch.order = body.order;
  const updated = await db.updateCategoryTile(id, patch);
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(updated);
}
