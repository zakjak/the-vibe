import { pgTable as table } from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import * as t from "drizzle-orm/pg-core";
import { users } from "./schema";
import { Contributor } from "../types/article";

export const articles = table(
  "articles",
  {
    id: t.integer().primaryKey().generatedAlwaysAsIdentity(),
    title: t.varchar("title", { length: 250 }),
    image: t.text().notNull(),
    imageTitle: t.text("image_title"),
    category: t.varchar({ length: 100 }),
    subCategory: t.text("sub_category"),
    date: t.timestamp().notNull().defaultNow(),
    imageCredit: t.varchar({ length: 250 }).notNull(),
    isDraft: t.boolean("is_draft"),
    isOwner: t.boolean("is_owner").default(false),
    story: t.text().notNull(),
    minRead: t.text("min_read"),
    tags: t
      .text("tags")
      .array()
      .default(sql`'{}'::text[]`),
    images: t
      .text("images")
      .array()
      .default(sql`'{}'::text[]`),
    imagesTitle: t
      .text("images_title")
      .array()
      .default(sql`'{}'::text[]`),
    authors: t
      .uuid("authors_id")
      .array()
      .default(sql`'{}'::uuid[]`)
      .references(() => users.id),
    views: t.integer().default(0),
    contributors: t.jsonb().$type<Contributor[]>().default([]),
    disclaimer: t
      .text()
      .default(
        "The views and opinions expressed in this article are those of the author and do not reflect position of The Vybe News. The Vybe News will not assume any responsibility for errors, omissions, or results obtained from the use of this content.",
      ),
  },
  (table) => [
    t.index("search_index").using(
      "gin",
      sql`(
          setweight(to_tsvector('english', ${table.title}), 'A') ||
          setweight(to_tsvector('english', ${table.story}), 'B') ||
          setweight(to_tsvector('english', ${table.category}), 'C')
      )`,
    ),
  ],
);

// export const sponsors = table("sponsors", {
//   id: t.serial("id").primaryKey(),
//   name: t.text("name").notNull(),
//   logoUrl: t.text("logo_url"),
//   website: t.text("website"),
// });

// export const sponsoredArticle = table("sponsored_articles", {
//   id: t.serial("id").primaryKey(),
//   articleId: t
//     .integer("article_id")
//     .references(() => articles.id)
//     .unique(),
//   sponsorId: t.integer("sponsor_id").references(() => sponsors.id),
//   disclosure: t.text("disclosure"),
//   startsAt: t.timestamp("starts_at"),
//   expiresAt: t.timestamp("expires_at"),
// });

export const readList = table("readlist", {
  id: t.serial("id").primaryKey(),
  ownerId: t
    .uuid("owner_id")
    .references(() => users.id, { onDelete: "cascade" }),
  articleId: t.integer("articleId").references(() => articles.id, {
    onDelete: "cascade",
  }),
});

export const articlesRelations = relations(articles, ({ many }) => ({
  readLists: many(readList),
}));

export const readListRelations = relations(readList, ({ one }) => ({
  article: one(articles, {
    fields: [readList.articleId],
    references: [articles.id],
  }),
}));

export const comments = table(
  "comment",
  {
    id: t.serial("id").primaryKey(),
    comment: t.text(),
    postId: t.integer("post_id").references(() => articles.id),
    ownerId: t.text("owner_id").references(() => users.id),
    parentId: t.integer("parent_id"),
    date: t.timestamp().notNull().defaultNow(),
  },
  (table) => {
    return {
      parentReference: t
        .foreignKey({
          columns: [table.parentId],
          foreignColumns: [table.id],
          name: "comments_parent_id_fkey_cascade",
        })
        .onDelete("cascade"),
    };
  },
);

export const commentVotes = table(
  "comment_votes",
  {
    id: t.serial("id").primaryKey(),
    commentId: t
      .integer("comment_id")
      .references(() => comments.id)
      .notNull(),
    userId: t
      .uuid("user_id")
      .references(() => users.id)
      .notNull(),
    vote: t.integer("vote").notNull(),
    createdAt: t.timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    uniqueUserVote: t.unique().on(table.commentId, table.userId),
  }),
);
