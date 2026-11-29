"use client";
import { calculateTime, slugify } from "@/lib/utils/helpers";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import { FaShareAlt } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa6";
import { plateToHtml } from "@/lib/utils/plateToHtml";
import { Article } from "@/lib/types/article";
import { useSavedArticle, useToggleBookmark } from "@/hooks/useBookmarks";
import { useSession } from "next-auth/react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { FaRegCopy, FaXTwitter } from "react-icons/fa6";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { useState } from "react";
import { TiTick } from "react-icons/ti";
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

const ArticleStory = ({
  articleStory,
}: {
  articleStory: { article: [Article, User[]] };
}) => {
  const { data: session } = useSession();
  const [copied, setCopied] = useState(false);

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

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
    } catch (err) {
      console.error("Failed to copy", err);
      setCopied(false);
    }
  };

  if (articleStory?.article[0]?.isDraft && !session?.user?.isAdmin) {
    return notFound();
  }

  return (
    <div className="lg:col-span-4 md:col-span-3 w-full col-span-6">
      <div className="">
        <h1 className="lg:text-3xl lg:font-semibold font-bold md:text-xl text-lg my-2">
          {articleStory?.article[0]?.title}
        </h1>
        <div className="flex text-[.65rem] items-center gap-1 mb-4">
          <span className="font-semibold tracking-wider text-red-500">
            {articleStory?.article[0]?.category?.toUpperCase()}
          </span>
          <Separator className="bg-gray-400 h-3.5 w-0.5" />
          <span>{calculateTime(articleStory?.article[0]?.date)}</span>
        </div>
        <div className="relative w-full h-70 md:h-75 lg:h-92">
          <Image
            src={articleStory?.article[0]?.image || ""}
            alt={`${articleStory?.article[0]?.imageTitle}` || "image"}
            className="w-full h-full object-cover rounded-lg absolute"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="eager"
          />
        </div>

        <h3 className="text-xs text-zinc-400 mt-2">
          {articleStory?.article[0]?.imageTitle}
        </h3>
      </div>
      <div className="flex justify-between pt-6">
        <div className="">
          <h2>Image Source: {articleStory?.article[0]?.imageCredit}</h2>

          <div className="flex items-center gap-2">
            <h2 className="">By: </h2>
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
        </div>
        <div>
          <Popover>
            <PopoverTrigger asChild>
              <span className="flex items-center gap-1 cursor-pointer">
                <span className="hover:underline">Share:</span> <FaShareAlt />
              </span>
            </PopoverTrigger>
            <PopoverContent className="flex flex-col gap-2">
              <div className="">
                {copied ? (
                  <div className="flex items-center gap-1">
                    <TiTick /> Copied Link
                  </div>
                ) : (
                  <Button variant="link" onClick={copyToClipboard}>
                    <FaRegCopy /> Copy Link
                  </Button>
                )}
              </div>
              <Link
                className="flex items-center gap-1"
                href={shareLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on Facebook"
              >
                <FaFacebookF /> Facebook
              </Link>
              <Link
                className="flex items-center gap-1"
                href={shareLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on X"
              >
                <FaXTwitter /> Twitter
              </Link>
              <Link
                className="flex items-center gap-1"
                href={shareLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on LinkedIn"
              >
                <FaLinkedinIn /> LinkedIn
              </Link>
            </PopoverContent>
          </Popover>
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
