import { Article } from "@/lib/types/article";
import { calculateTime } from "@/lib/utils/helpers";
import { Separator } from "@radix-ui/react-separator";
import Link from "next/link";

const ListTopStories = ({ articles }: { articles: Article[] }) => {
  return (
    <div>
      {articles?.map((story) => (
        <div key={story.id} className="flex flex-col gap-2 mt-2">
          <Separator className="h-0.5 w-full bg-gray-300" />
          <Link
            href={`${process.env.NEXT_PUBLIC_API_URL}/${story.category}/${story.id}/${story.title.replaceAll(
              " ",
              "-",
            )}`}
          >
            <h2 className="hover:underline text-sm line-clamp-3">
              {story.title}
            </h2>
          </Link>
          <div className="flex gap-2 items-center dark:text-gray-200 text-[.6rem] ">
            <span className="font-semibold text-red-500">
              {story?.category.toUpperCase()}
            </span>
            <Separator className="w-0.5 h-3 bg-zinc-400" />
            <span>{calculateTime(story.date)}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListTopStories;
