"use client";

import { SocialProps, User, UserInfo } from "@/lib/types/users";
import Image from "next/image";
import SocialMediaComponent from "./SocialMediaComponent";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import ProfileCrumb from "./ProfileCrumb";

const WriterUserProfile = ({
  userInfo,
  writerBio,
  totalArticles,
}: {
  userInfo: User[];
  writerBio: UserInfo[];
  totalArticles: number;
}) => {
  const lines = writerBio && writerBio[0]?.bio?.split(/\r?\n/).filter(Boolean);

  return (
    <>
      <ProfileCrumb name={userInfo[0]?.name as string} />
      <div className="md:grid md:grid-cols-3 p-4 lg:p-8 gap-4">
        <div className="w-full md:h-100">
          <div className="h-50 w-50 md:h-80  md:w-full relative  mx-auto">
            {userInfo[0]?.image && (
              <Image
                alt={`${userInfo[0]?.name} Profile Picture`}
                src={userInfo[0]?.image as string}
                className=" w-full h-full object-cover absolute md:rounded-2xl rounded-full border-3 border-red-50"
                fill
                sizes="(min-width: 808px) 50vw, 100vw"
              />
            )}
          </div>
        </div>
        <div className="flex col-span-2 justify-between md:mt-0 text-center">
          <div className="text-center md:text-start">
            <div className="">
              <h1 className="font-semibold tracking-wider mt-2 text-2xl lg:text-4xl w-full ">
                {userInfo[0]?.name}
              </h1>
              <h3>{writerBio[0]?.postion}</h3>
            </div>
            {writerBio && userInfo && (
              <div className="flex flex-col items-center md:items-start">
                <h3 className="text-sm md:text-[.95rem] my-4 line-clamp-2 lg:line-clamp-3">
                  {writerBio[0]?.bio}
                </h3>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="cursor-pointer">
                      Read Full Bio
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="z-999">
                    <DialogHeader className="flex items-center">
                      <div className="relative h-35 w-35">
                        <Image
                          src={userInfo[0]?.image as string}
                          alt={`${userInfo[0]?.name} profile`}
                          className="absolute object-cover rounded-full"
                          fill
                          sizes="(min-width: 808px) 50vw, 100vw"
                        />
                      </div>
                      <DialogDescription className="font-semibold tracking-wider mt-2 text-2xl md:text-xl lg:text-2xl dark:text-white">
                        {userInfo[0]?.name}
                      </DialogDescription>
                      <DialogDescription className="font-semibold tracking-wider dark:text-white">
                        {writerBio[0]?.postion}
                      </DialogDescription>
                      <SocialMediaComponent
                        data={writerBio[0] as SocialProps}
                      />
                    </DialogHeader>
                    <DialogHeader className="text-start overflow-scroll h-[45vh] text-zinc-800 dark:text-white p-2">
                      <p>{lines?.join("\n")}</p>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>

                <SocialMediaComponent data={writerBio[0] as SocialProps} />

                <p className="px-4 py-1 text-sm border rounded-full font-semibold">
                  {totalArticles > 1
                    ? `${totalArticles} Published Articles`
                    : `${totalArticles}  Published Article`}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default WriterUserProfile;
