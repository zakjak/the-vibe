"use client";

import TopCategoryStory from "./TopCategoryStory";
import PaginationComponent from "./PaginationComponent";
import { usePolitics } from "@/hooks/usePolitics";
import { Article } from "@/lib/types/article";
import CategoriesPageSkeleton from "./CategoriesPageSkeleton";

const AllPolitics = ({ page }: { page: string }) => {
  const pageNumber = Number(page) || 1;

  const { data: politics, isLoading } = usePolitics(pageNumber);

  const articles: Article[] = politics?.response;

  if (isLoading) return <CategoriesPageSkeleton />;

  if (articles.length < 1)
    return (
      <h1 className="text-center mt-10 font-semibold">
        There are no stories here yet. Stay tuned for the latest updates.
      </h1>
    );

  return (
    <div className="w-ful pt-6">
      {politics && (
        <>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4 lg:gap-6 lg:w-240 md:w-160 w-[70%] mx-auto">
            {articles?.map((story) => (
              <TopCategoryStory key={story?.id} topStory={story} />
            ))}
          </div>
          <div className="mt-8">
            {politics?.pageNumber > 1 && (
              <PaginationComponent pageNumber={politics?.pageNumber} />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AllPolitics;
