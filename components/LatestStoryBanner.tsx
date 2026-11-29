import { Card, CardFooter } from "@/components/ui/card";
import { Article } from "@/lib/types/article";
import { calculateTime } from "@/lib/utils/helpers";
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
            <div className="h-80 w-full relative">
              <Image
                src={article?.image}
                alt={`${article?.title}`}
                className="w-full h-full object-cover rounded-xl absolute"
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
          <CardFooter className="text-[.6rem] flex gap-2">
            <span className="font-semibold text-gray-200">
              {article?.category.toUpperCase()}
            </span>
            <Separator className="bg-gray-400 h-4 w-0.5" />
            <span className="text-zinc-400">
              {calculateTime(article?.date)}
            </span>
          </CardFooter>
        </>
      )}
    </Card>
  );
};

export default LatestStoryBanner;
