import { articles } from "@/lib/schema/articles";
import { about, db, users } from "@/lib/schema/schema";
import { arrayContains, count, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const writerBio = await db
      .select()
      .from(about)
      .where(eq(about.ownerId, id));

    const userInfo = await db.select().from(users).where(eq(users.id, id));

    const totalArticles = await db
      .select({ count: count() })
      .from(articles)
      .where(arrayContains(articles.authors, [id]));

    return NextResponse.json({ writerBio, userInfo, totalArticles });
  } catch (err) {
    console.log(err);
    return NextResponse.json("Server error");
  }
}
