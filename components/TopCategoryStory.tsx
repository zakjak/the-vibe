"use client";

import Image from "next/image";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { calculateTime } from "@/lib/utils/helpers";
import { Article } from "@/lib/types/article";
import { useDeleteArticle } from "@/hooks/useArticle";
import { AiOutlineDelete } from "react-icons/ai";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { TbEdit } from "react-icons/tb";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import ArticleDialogContent from "./ArticleDialogContent";
import { useSession } from "next-auth/react";
import { User } from "@/lib/types/users";
import { Dialog } from "./ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";
import { Badge } from "./ui/badge";
import { CiImageOff } from "react-icons/ci";
const TopCategoryStory = ({ topStory }: { topStory: Article }) => {
  const [openDelete, setOpenDelete] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const { data: session } = useSession();

  const { mutate } = useDeleteArticle();
  const pathname = usePathname();
  const isProfile = pathname.includes("/profile");

  const handleEdit = () => {
    setOpenEdit(true);
  };

  return (
    <>
      <Card className="mt-2">
        <div className="relative">
          <Link
            href={`/${topStory?.category}/${topStory?.id}/${
              topStory && topStory?.title?.replaceAll(" ", "-")
            }`}
          >
            <div className="relative w-full h-50">
              <Image
                src={topStory?.image}
                alt={`${topStory?.title}`}
                className=" w-full h-56 object-cover absolute"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </Link>
          <div>
            {isProfile && (
              <>
                <div className="flex flex-col gap-2 absolute top-3 right-3">
                  <Button
                    variant="destructive"
                    onClick={() => setOpenDelete(true)}
                    className="rounded-full cursor-pointer hover:bg-red-600 font-semibold"
                  >
                    <AiOutlineDelete />
                    Delete
                  </Button>
                  <Dialog
                    open={openEdit}
                    onOpenChange={(open) => {
                      setOpenEdit(open);
                    }}
                  >
                    <DialogTrigger asChild>
                      <Button onClick={handleEdit} className="cursor-pointer">
                        <TbEdit />
                        Edit
                      </Button>
                    </DialogTrigger>

                    <ArticleDialogContent
                      user={session?.user as User}
                      openEdit={openEdit}
                      articleId={topStory?.id as number}
                      setOpenEdit={setOpenEdit}
                    />
                  </Dialog>
                </div>
                {topStory?.isDraft && (
                  <Badge
                    className="absolute top-3 left-3 font-bold text-lg"
                    variant="destructive"
                  >
                    Draft
                  </Badge>
                )}
              </>
            )}
          </div>
          <AlertDialog open={openDelete} onOpenChange={setOpenDelete}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Are you sure, you want to delete
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  your article and remove your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => mutate(topStory?.id as number)}
                >
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <div className="mt-4">
          <Link
            href={`/${topStory?.category}/${
              topStory?.id
            }/${topStory?.title?.replaceAll(" ", "-")}`}
          >
            <h2 className="text-[15px] line-clamp-2 hover:underline">
              {topStory?.title}
            </h2>
          </Link>
          <div className="flex items-center gap-2 text-[.6rem] mt-2 dark:text-zinc-300">
            <span className="font-bold tracking-wider text-red-500">
              {topStory?.category?.toUpperCase()}
            </span>
            <Separator className="h-4! w-0.5! bg-gray-300" />
            <span className="font-bold">{calculateTime(topStory?.date)}</span>
          </div>
        </div>
      </Card>
    </>
  );
};

export default TopCategoryStory;
