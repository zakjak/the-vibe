"use client";

import { User } from "@/lib/types/users";
import Image from "next/image";
import { useAuthors } from "@/hooks/useAuthors";
import Link from "next/link";
import { Separator } from "./ui/separator";
import { CiFacebook, CiLinkedin } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import PaginationComponent from "./PaginationComponent";
import { slugify } from "@/lib/utils/helpers";
import ProfileCrumb from "./ProfileCrumb";

const AuthorComponent = ({ page }: { page: string }) => {
  const pageNumber = Number(page) || 1;

  const { data: users, isLoading } = useAuthors();

  const authors: User[] = users?.authors;
  return (
    <div className="lg:w-260 md:w-160 w-[70%] mx-auto ">
      <ProfileCrumb />
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4 lg:gap-6 mt-6">
        {authors?.map((user: User) => (
          <div key={user?.id} className="grid grid-cols-5 gap-2 items-start">
            <Link
              href={`/profiles/${slugify(user?.name as string)}/${user?.id}`}
              className="w-full h-40 relative col-span-2"
            >
              <Image
                src={user?.image as string}
                alt=""
                fill
                className="absolute object-cover"
              />
            </Link>

            <div className="mt-2 col-span-3 flex flex-col items-start gap-2">
              {user.position && (
                <span className="text-xs font-semibold border px-2 py-1 rounded-full">
                  {user.position}
                </span>
              )}

              <Link
                href={`/profiles/${slugify(user?.name as string)}/${user?.id}`}
                className="text-lg lg:text-xl font-bold cursor-pointer hover:underline"
              >
                {user?.name}
              </Link>
              <p className="line-clamp-2 text-xs">{user.bio}</p>
              <Separator />
              <div className="flex items-center justify-between w-full">
                <span className="text-sm ">
                  {(user.totalArticles ?? 0) > 0 &&
                    `${user.totalArticles} ${user.totalArticles === 1 ? "article" : "articles"}`}
                </span>
                <div className="flex gap-2">
                  <Link href={`${user.fb}`} target="_blank">
                    <CiFacebook size={20} />
                  </Link>
                  <Link href={`${user.twitter}`} target="_blank">
                    <FaXTwitter size={20} />
                  </Link>
                  <Link href={`${user.linkedIn}`}>
                    <CiLinkedin size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="mt-8">
          {users?.pageNumber > 1 && (
            <PaginationComponent pageNumber={users?.pageNumber} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorComponent;
