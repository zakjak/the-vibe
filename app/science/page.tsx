import AllScience from "@/components/AllScience";

const SciencePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const { page } = await searchParams;

  return (
    <div className="mb-4">
      <AllScience page={page as string} />
    </div>
  );
};

export default SciencePage;
