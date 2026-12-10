import { keepPreviousData, useQuery } from "@tanstack/react-query";

const fetchAuthors = async () => {
  const res = await fetch(`/api/authors`);
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const useAuthors = () => {
  return useQuery({
    queryKey: ["authors"],
    queryFn: () => fetchAuthors(),
    placeholderData: keepPreviousData,
  });
};
