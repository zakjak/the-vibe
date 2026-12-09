"use client";

import { Button } from "./ui/button";
import React, { useState } from "react";
import { User } from "@/lib/types/users";
import { Dialog, DialogTrigger } from "./ui/dialog";

import ArticleDialogContent from "./ArticleDialogContent";
import { FaRegFileAlt } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa6";

const ArticleForm = ({ user }: { user: User }) => {
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  return (
    <Dialog modal={false} onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer flex p-10" variant="outline">
          <span className="bg-blue-950 p-4 rounded-lg text-4xl">
            <FaRegFileAlt className="text-white" size={100} />
          </span>
          <div className="flex flex-col text-justify items-start">
            <span className="font-extrabold text-lg"> Create Article</span>
            <span className="text-xs text-zinc-300 font-semibold whitespace-normal">
              Share your thoughts and insights
            </span>
          </div>
          <FaChevronRight className="text-zinc-300" />
        </Button>
      </DialogTrigger>
      <ArticleDialogContent
        user={user}
        setOpenEdit={setOpenEdit}
        openEdit={openEdit}
        setOpen={setOpen}
      />
    </Dialog>
  );
};

export default ArticleForm;
