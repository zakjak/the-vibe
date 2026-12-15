import { Card, CardFooter } from "@/components/ui/card";
import { Article } from "@/lib/types/article";
import { calculateTime } from "@/lib/utils/helpers";
import { plateToHtml } from "@/lib/utils/plateToHtml";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import Link from "next/link";
const LatestStoryBanner = ({ article }: { article: Article }) => {
  return (
    <Card className="flex flex-col gap-2">
      {article && (
        <>
          <Link
            href={`/${article?.category}/${
              article?.id
            }/${article?.title.replaceAll(" ", "-")}`}
          >
            <div className="h-80 w-full object relative aspect-video">
              <Image
                src={article?.image}
                alt={`${article?.title}`}
                className="w-full object-cover rounded-xl absolute aspect-3/2 object-[50%_20%]"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </Link>
          <Link
            href={`/${article?.category}/${
              article?.id
            }/${article?.title.replaceAll(" ", "-")}`}
          >
            <h2 className="font-bold hover:underline">{article?.title}</h2>
          </Link>
          <CardFooter className="text-[.6rem] font-semibold dark:text-gray-200 flex flex-col items-start -mt-3 ">
            <Link
              href={`/${article?.category}/${
                article?.id
              }/${article?.title.replaceAll(" ", "-")}`}
              className="line-clamp-2 "
            >
              {plateToHtml(JSON.parse(article?.story))}
            </Link>
            <div className="flex items-center gap-2 mt-1">
              <span className=" text-red-500 px-1 rounded-2xl">
                {article?.category.toUpperCase()}
              </span>
              <Separator className="bg-gray-400 h-3 w-0.5" />
              <span>{calculateTime(article?.date)}</span>
            </div>
          </CardFooter>
        </>
      )}
    </Card>
  );
};

export default LatestStoryBanner;
