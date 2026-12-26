"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

const fetchScience = async (page: number) => {
  const res = await fetch(`/api/articles/science?page=${page}`);
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const useScience = (page: number) => {
  return useQuery({
    queryKey: ["science", page],
    queryFn: () => fetchScience(page),
    placeholderData: keepPreviousData,
  });
};
