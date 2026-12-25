import { FaShareAlt } from "react-icons/fa";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover";
import { TiTick } from "react-icons/ti";
import { Button } from "./ui/button";
import { useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaRegCopy,
  FaXTwitter,
} from "react-icons/fa6";
import Link from "next/link";

type ShareLinksProps = {
  facebook: string;
  linkedin: string;
  twitter: string;
};

const ArticleStoryShareSmall = ({
  shareLinks,
  articleUrl,
}: {
  shareLinks: ShareLinksProps;
  articleUrl: string;
}) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
    } catch (err) {
      console.error("Failed to copy", err);
      setCopied(false);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <span className="flex md:hidden h-full items-center justify-start gap-1 cursor-pointer">
          <span className="hover:underline mt-2 flex items-center">Share:</span>{" "}
          <span className="bg-red-5 h-full mt-2">
            <FaShareAlt size={12} />
          </span>
        </span>
      </PopoverTrigger>
      <PopoverContent className="flex flex-col gap-2">
        <div className="">
          {copied ? (
            <div className="flex items-center gap-1">
              <TiTick /> Copied Link
            </div>
          ) : (
            <Button variant="link" onClick={copyToClipboard}>
              <FaRegCopy /> Copy Link
            </Button>
          )}
        </div>
        <Link
          className="flex items-center gap-1"
          href={shareLinks.facebook}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on Facebook"
        >
          <FaFacebookF /> Facebook
        </Link>
        <Link
          className="flex items-center gap-1"
          href={shareLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on X"
        >
          <FaXTwitter /> Twitter
        </Link>
        <Link
          className="flex items-center gap-1"
          href={shareLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on LinkedIn"
        >
          <FaLinkedinIn /> LinkedIn
        </Link>
      </PopoverContent>
    </Popover>
  );
};

export default ArticleStoryShareSmall;
