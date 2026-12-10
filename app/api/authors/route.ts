import { articles } from "@/lib/schema/articles";
import { about, db, users } from "@/lib/schema/schema";
import { count, countDistinct, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  try {
    const page = Number(searchParams.get("page")) || 1;
    const calculatePageNumber = (page - 1) * 10;

    const authors = await db
      .select({
        id: users.id,
        name: users.name,
        image: users.image,
        totalArticles: countDistinct(articles.id),
        bio: about.bio,
        position: about.postion,
        fb: about.fb,
        twitter: about.twitter,
        linkedIn: about.linkedIn,
      })
      .from(users)
      .where(eq(users.isAdmin, true))
      .leftJoin(about, sql`${users.id} = ${about.ownerId}::text`)
      .leftJoin(articles, sql`${users.id} = ANY(${articles.authors}::text[])`)
      .groupBy(
        users.id,
        about.bio,
        about.postion,
        about.linkedIn,
        about.twitter,
        about.fb,
      )
      .limit(10)
      .offset(calculatePageNumber);

    const countRows = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.isAdmin, true));

    const pageNumber = Math.ceil(countRows[0].count / 10);

    return NextResponse.json({ authors, pageNumber });
  } catch (err) {
    console.log(err);
    return NextResponse.json("Server error");
  }
}
