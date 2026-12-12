import Link from "next/link";
import { useState } from "react";
import {
  FaFacebookF,
  FaLinkedin,
  FaRegCopy,
  FaSquareFacebook,
  FaSquareXTwitter,
  FaXTwitter,
} from "react-icons/fa6";
import { TiSocialLinkedin, TiTick } from "react-icons/ti";
import { Button } from "./ui/button";
import { AiFillFacebook } from "react-icons/ai";

type ShareLinksProps = {
  facebook: string;
  linkedin: string;
  twitter: string;
};

const ArticleStoryShareLarge = ({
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
    <div className="hidden md:flex md:items-center gap-2">
      <Link
        className="flex items-center gap-1 rounded-xl w-8 h-8 lg:w-9 lg:h-9 justify-center bg-blue-600"
        href={shareLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on Facebook"
      >
        <FaFacebookF className="text-white  text-lg" />
      </Link>
      <Link
        className="flex items-center gap-1 bg-blue-700  rounded-xl w-8 h-8 lg:w-9 lg:h-9 justify-center"
        href={shareLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on LinkedIn"
      >
        <TiSocialLinkedin className="text-white  text-xl" />
      </Link>
      <Link
        className="flex items-center gap-1 bg-black rounded-xl w-8 h-8 lg:w-9 lg:h-9 justify-center"
        href={shareLinks.twitter}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on X"
      >
        <FaXTwitter className="text-white text-xl" />
      </Link>
      <div className="">
        {copied ? (
          <div className="flex items-center gap-1">
            <TiTick /> Link Copied
          </div>
        ) : (
          <Button variant="link" onClick={copyToClipboard}>
            <FaRegCopy />
          </Button>
        )}
      </div>
    </div>
  );
};

export default ArticleStoryShareLarge;
