import { SocialProps, User, UserInfo } from "@/lib/types/users";
import React from "react";
import Image from "next/image";
import SocialMediaComponent from "./SocialMediaComponent";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";

const WriterUserProfile = ({
  userInfo,
  writerBio,
}: {
  userInfo: User[];
  writerBio: UserInfo[];
}) => {
  const lines = writerBio && writerBio[0]?.bio?.split(/\r?\n/).filter(Boolean);

  return (
    <>
      <div className="md:grid md:grid-cols-3 p-8 gap-2">
        <div className="w-full h-80 md:h-100">
          <div className="relative w-[80%] h-80">
            {userInfo[0]?.image && (
              <Image
                alt={`${userInfo[0]?.name} Profile Picture`}
                src={userInfo[0]?.image as string}
                className="absolute object-cover"
                fill
                sizes="(min-width: 808px) 50vw, 100vw"
              />
            )}
          </div>
        </div>
        <div className="flex col-span-2 justify-between mt-5 md:mt-0">
          <div className="">
            <div className="flex justify-between">
              <h1 className="font-semibold tracking-wider mt-2 text-4xl">
                {userInfo[0]?.name}
              </h1>
            </div>
            {writerBio && userInfo && (
              <div className="">
                <h3 className="lg:text-lg text-lg my-4">
                  {writerBio[0]?.bio?.split("\n")[0]}
                </h3>

                <SocialMediaComponent data={writerBio[0] as SocialProps} />

                <Dialog>
                  <DialogTrigger asChild>
                    <Button>Read Full Bio</Button>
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
                      <DialogDescription className="text-2xl dark:text-white text-zinc-800">
                        {userInfo[0]?.name}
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
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default WriterUserProfile;
