"use client";

import TopCategoryStory from "./TopCategoryStory";
import PaginationComponent from "./PaginationComponent";
import { useBusiness } from "@/hooks/useBusiness";
import { Article } from "@/lib/types/article";
import CategoriesPageSkeleton from "./CategoriesPageSkeleton";

const AllBusiness = ({ page }: { page: string }) => {
  const pageNumber = Number(page) || 1;

  const { data: business, isLoading } = useBusiness(pageNumber);

  const articles: Article[] = business?.response;

  if (isLoading) return <CategoriesPageSkeleton />;

  if (articles.length < 1) {
    return (
      <h1 className="text-center mt-10 font-semibold">
        There are no stories here yet. Stay tuned for the latest updates.
      </h1>
    );
  }

  return (
    <div className="w-full pt-6">
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4 lg:gap-6 lg:w-240 md:w-160 w-[70%] mx-auto">
        {articles?.map((story) => (
          <TopCategoryStory key={story.id} topStory={story} />
        ))}
      </div>
      <div className="mt-8">
        {business?.pageNumber > 1 && (
          <PaginationComponent pageNumber={business?.pageNumber} />
        )}
      </div>
    </div>
  );
};

export default AllBusiness;
