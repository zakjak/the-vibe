import AuthorComponent from "@/components/AuthorComponent";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const { page } = await searchParams;

  return (
    <div className="w-full py-6">
      <AuthorComponent page={page as string} />
    </div>
  );
};

export default page;
