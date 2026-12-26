"use client";

import TopCategoryStory from "./TopCategoryStory";
import PaginationComponent from "./PaginationComponent";
import { Article } from "@/lib/types/article";
import CategoriesPageSkeleton from "./CategoriesPageSkeleton";
import { useScience } from "@/hooks/useScience";

const AllScience = ({ page }: { page: string }) => {
  const pageNumber = Number(page) || 1;

  const { data: science, isLoading } = useScience(pageNumber);

  const articles: Article[] = science?.response;

  if (isLoading) return <CategoriesPageSkeleton />;

  if (articles.length < 1)
    return (
      <h1 className="text-center mt-10 font-semibold">
        There are no stories here yet. Stay tuned for the latest updates.
      </h1>
    );

  return (
    <div className="w-ful pt-6">
      {science && (
        <>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4 lg:gap-6 lg:w-240 md:w-160 w-[70%] mx-auto">
            {articles?.map((story) => (
              <TopCategoryStory key={story?.id} topStory={story} />
            ))}
          </div>
          <div className="mt-8">
            {science?.pageNumber > 1 && (
              <PaginationComponent pageNumber={science?.pageNumber} />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AllScience;
