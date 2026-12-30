"use client";
import { calculateTime, slugify } from "@/lib/utils/helpers";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import { FaBookmark, FaUsers } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa6";
import { plateToHtml } from "@/lib/utils/plateToHtml";
import { Article } from "@/lib/types/article";
import { useSavedArticle, useToggleBookmark } from "@/hooks/useBookmarks";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { User } from "@/lib/types/users";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { notFound } from "next/navigation";
import { Spinner } from "./ui/spinner";
import ArticleStoryShareLarge from "./ArticleStoryShareLarge";
import ArticleStoryShareSmall from "./ArticleStoryShareSmall";

const ArticleStory = ({
  articleStory,
}: {
  articleStory: { article: [Article, User[]] };
}) => {
  const { data: session } = useSession();

  const articleUrl = `${process.env.API_URL}/${
    articleStory?.article[0]?.category
  }/${
    articleStory?.article[0]?.id
  }/${articleStory?.article[0]?.title?.replaceAll(" ", "-")}`;

  const encodedTitle = encodeURIComponent(articleStory?.article[0]?.title);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${articleUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${articleUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${articleUrl}&text=${encodedTitle}`,
  };

  const { data: savedArticle, isLoading } = useSavedArticle(
    session?.user?.id as string,
  );

  const { mutate, data: toggleMark } = useToggleBookmark(
    session?.user?.id as string,
  );

  const isSaving =
    Array.isArray(toggleMark) &&
    toggleMark?.some((item) => item.ownerId === session?.user?.id);

  const isSavedData =
    Array.isArray(savedArticle) &&
    savedArticle?.some((item) => item.ownerId === session?.user?.id);

  if (articleStory?.article[0]?.isDraft && !session?.user?.isAdmin) {
    return notFound();
  }

  console.log(articleStory?.article);

  return (
    <div className="lg:col-span-4 md:col-span-3 w-full col-span-6">
      <div className="">
        <h1 className="lg:text-3xl lg:font-semibold font-bold md:text-xl text-lg my-2">
          {articleStory?.article[0]?.title}
        </h1>
        <div className="md:flex justify-between text-[.65rem] items-center mb-4 mt-6">
          <div className="flex flex-col lg:flex-row md:flex gap-1">
            {articleStory?.article[0]?.subCategory ? (
              <span className="font-semibold tracking-wider text-red-500">
                {articleStory?.article[0]?.subCategory?.toUpperCase()}
              </span>
            ) : (
              <span className="font-semibold tracking-wider text-red-500">
                {articleStory?.article[0]?.category?.toUpperCase()}
              </span>
            )}
            <div className="flex items-center gap-2">
              <Separator className="bg-gray-400 h-3.5 w-0.5 hidden lg:block" />
              <span>{calculateTime(articleStory?.article[0]?.date)}</span>
              <Separator className="bg-gray-400 h-3.5 w-0.5 " />
              <span>{articleStory?.article[0]?.minRead} min read</span>
            </div>
          </div>
          <ArticleStoryShareSmall
            shareLinks={shareLinks}
            articleUrl={articleUrl}
          />
          <ArticleStoryShareLarge
            shareLinks={shareLinks}
            articleUrl={articleUrl}
          />
        </div>
        <div className="relative aspect-square">
          <Image
            src={articleStory?.article[0]?.image || ""}
            alt={`${articleStory?.article[0]?.imageTitle}` || "image"}
            className="absolute rounded-lg object-cover"
            fill
            sizes="(min-width: 1024px) 768px, 100vw"
            loading="eager"
            priority
          />
        </div>
        <h3 className="text-xs text-zinc-400 mt-2">
          {articleStory?.article[0]?.imageTitle}
          <span>(Image Source: {articleStory?.article[0]?.imageCredit})</span>
        </h3>
      </div>
      <div className="flex justify-between my-4 md:my-6">
        <div className="flex flex-col gap-3 w-full">
          {articleStory?.article[0]?.isOwner ? (
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-sm md:text-[1rem]">By </h2>
              <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale ">
                {articleStory?.article[1]?.map((user) => (
                  <Avatar key={user?.id}>
                    <AvatarImage src={user?.image || "image"} alt="@shadcn" />
                    <AvatarFallback className="font-bold">
                      {user?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>

              <div className="flex gap-1">
                {articleStory?.article[1].length < 2 && (
                  <Link
                    href={`/profiles/${slugify(
                      articleStory?.article[1][0]?.name as string,
                    )}/${articleStory?.article[1][0]?.id}`}
                    className="flex items-center gap-2 whitespace-nowrap hover:underline"
                  >
                    {articleStory?.article[1][0]?.name}
                  </Link>
                )}
                {articleStory?.article[1].length > 1 && (
                  <NavigationMenu>
                    <NavigationMenuList className="flex-wrap">
                      <NavigationMenuList>
                        <NavigationMenuItem>
                          <NavigationMenuTrigger>
                            +{articleStory?.article[1].length - 1} more{" "}
                            {articleStory?.article[1].length - 1 > 1
                              ? "people"
                              : "person"}
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="">
                              {articleStory?.article[1]?.map((user) => (
                                <li className="row-span-3" key={user?.id}>
                                  <NavigationMenuLink asChild className="">
                                    <Link
                                      href={`/profiles/${slugify(
                                        user?.name as string,
                                      )}/${user?.id}`}
                                    >
                                      <div className="flex items-center gap-2 flex-nowrap px-2 py-2">
                                        <Avatar key={user?.id}>
                                          <AvatarImage
                                            src={user?.image || "image"}
                                            alt="@shadcn"
                                          />
                                          <AvatarFallback className="font-bold">
                                            {user?.name?.charAt(0)}
                                          </AvatarFallback>
                                        </Avatar>
                                        <span className="whitespace-nowrap">
                                          {user?.name}
                                        </span>
                                      </div>
                                    </Link>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                      </NavigationMenuList>
                    </NavigationMenuList>
                  </NavigationMenu>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center">
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage
                    src={articleStory?.article[1][0]?.image || "image"}
                    alt="@shadcn"
                  />
                  <AvatarFallback className="font-bold">
                    {articleStory?.article[1][0]?.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="">
                  <h2 className="text-xs">Published by</h2>
                  <Link
                    href={`/profiles/${slugify(
                      articleStory?.article[1][0]?.name as string,
                    )}/${articleStory?.article[1][0]?.id}`}
                    className="text-sm font-semibold hover:underline"
                  >
                    <div className="flex items-center gap-2">
                      <p>{articleStory?.article[1][0]?.name}</p>
                    </div>
                  </Link>
                </div>
              </div>

              <Separator className="bg-gray-400 h-[90%] w-0.5 mx-4" />

              {articleStory?.article[0]?.contributors.map((contributor) => (
                <div>
                  {contributor?.title == "owner" && (
                    <div className="text-sm">
                      <h2 className="text-sm">by</h2>
                      <p className="font-semibold">{contributor.name}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {!!articleStory?.article[0]?.contributors.length && (
            <div className="flex flex-col gap-2 mt-3 border w-full p-4 rounded-lg shadow-md">
              <div className="flex gap-2">
                <FaUsers size={35} className="text-red-700" />
                <div className="">
                  <h1 className="font-bold tracking-wide text-lg">
                    Contributors:
                  </h1>
                  <p className="text-xs">This article was contributed to by:</p>
                </div>
              </div>

              <div className="lg:flex gap-4 mt-2">
                {articleStory?.article[0]?.contributors?.map(
                  (contributor, index) => (
                    <div
                      key={`${contributor.name}-${index}`}
                      className="lg:flex gap-4 w-full mt-2 lg:mt-0"
                    >
                      {index > 0 && (
                        <Separator className="w-[.1rem] h-full bg-black" />
                      )}

                      <div className="flex flex-col">
                        <span className="text-lg font-semibold">
                          {contributor.name}
                        </span>
                        <span className="text-xs">{contributor.title}</span>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}
        </div>
        <div>
          {session?.user ? (
            <span
              onClick={() => mutate(articleStory?.article[0]?.id ?? 0)}
              className="flex items-center gap-1 cursor-pointer"
            >
              {isSavedData || isSaving ? "Saved:" : "Save:"}
              {isLoading ? (
                <Spinner />
              ) : isSavedData || isSaving ? (
                <FaBookmark />
              ) : (
                <FaRegBookmark />
              )}
              {/* {isSavedData || isSaving ? (
                isFetching ? (
                  
                ) : (
                  <Spinner />
                )
              ) : (
                <FaRegBookmark />
              )} */}
            </span>
          ) : (
            <span className="flex items-center gap-2 font-bold">
              <FaBookmark /> Login to save
            </span>
          )}
        </div>
      </div>
      <div className="prose mx-auto">
        {plateToHtml(
          JSON.parse(articleStory?.article[0]?.story),
          articleStory?.article[0]?.images,
          articleStory?.article[0]?.imagesTitle,
        )}
      </div>
      <div className="mt-10 bg-gray-600 p-3 rounded-md text-white">
        <p>
          <span className="font-bold tracking-wider">Disclaimer: </span>
          {articleStory?.article[0]?.disclaimer}
        </p>
      </div>
    </div>
  );
};

export default ArticleStory;
