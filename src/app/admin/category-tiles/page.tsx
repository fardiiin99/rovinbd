import { db } from '@/lib/db';
import CategoryTilesAdmin from './CategoryTilesAdmin';

export default async function CategoryTilesPage() {
  const tiles = await db.listCategoryTiles();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Category Tiles</h1>
      <p className="text-stone-600 mt-1">
        Edit the homepage category showcase — 2 wide feature banners on top, then the first 6 product tiles by position. All images, labels, links, colors and positions are editable.
      </p>
      <div className="mt-6"><CategoryTilesAdmin initial={tiles} /></div>
    </div>
  );
}
