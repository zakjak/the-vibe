import { articles } from "@/drizzle/schema";
import { db } from "@/lib/schema/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const {
    title,
    image,
    imageTitle,
    images,
    imagesTitle,
    imageCredit,
    story,
    authors,
    isDraft,
    category,
    tags,
    contributors,
    isOwner,
  } = body;

  try {
    const response = await db
      .insert(articles)
      .values({
        title,
        image,
        imageTitle,
        category,
        imageCredit,
        story,
        tags,
        images,
        isDraft,
        authorsId: authors,
        imagesTitle,
        contributors,
        isOwner,
      })
      .returning();
    return NextResponse.json(response);
  } catch (err) {
    console.log(err);
    return NextResponse.json("Server error, try again");
  }
}

export async function PATCH(req: Request) {
  const body = await req.json();

  const {
    title,
    image,
    imageTitle,
    images,
    imagesTitle,
    imageCredit,
    story,
    authors,
    isDraft,
    category,
    tags,
    articleId,
    minRead,
    subCategory,
    contributors,
    isOwner,
  } = body;

  try {
    const response = await db
      .update(articles)
      .set({
        title,
        image,
        images,
        imagesTitle,
        imageCredit,
        imageTitle,
        story,
        authorsId: authors,
        isDraft,
        category,
        tags,
        minRead,
        subCategory,
        contributors,
        isOwner,
      })
      .where(eq(articles.id, articleId))
      .returning();

    console.log(response);

    return NextResponse.json(response);
  } catch (err) {
    console.log(err);
    return NextResponse.json("Serer error", { status: 500 });
  }
}
