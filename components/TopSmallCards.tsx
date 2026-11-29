import { Card } from "@/components/ui/card";
import { Article } from "@/lib/types/article";
import { calculateTime } from "@/lib/utils/helpers";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import Link from "next/link";

const TopSmallCards = ({ article }: { article: Article }) => {
  return (
    <Card className="">
      <Link
        href={`${process.env.NEXT_PUBLIC_API_URL}/${article.category}/${article.id}/${article.title.replaceAll(
          " ",
          "-",
        )}`}
      >
        {/* w-full h-72 lg:h-48 md:h-62 */}
        <div className="w-full lg:h-48 md:h-62 h-60 relative">
          <Image
            src={article.image}
            alt={`${article.title}`}
            className="w-full h-full object-cover rounded-xl absolute"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      <div className="leading-4 mt-1">
        <Link
          href={`${process.env.NEXT_PUBLIC_API_URL}/${article.category}/${article.id}/${article.title.replaceAll(
            " ",
            "-",
          )}`}
        >
          <h3 className="md:text-[13px] text-md line-clamp-2 hover:underline">
            {article.title}
          </h3>
        </Link>

        <div className="flex gap-2 font-semibold items-center dark:text-gray-200 mt-1 text-[.6rem]">
          <span className="text-red-500">
            {article?.category.toUpperCase()}
          </span>
          <Separator className="w-0.5 h-3 bg-zinc-400" />
          <span>{calculateTime(article.date)}</span>
        </div>
      </div>
    </Card>
  );
};

export default TopSmallCards;
