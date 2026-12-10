import { MdHomeFilled } from "react-icons/md";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "./ui/breadcrumb";

const ProfileCrumb = ({ name }: { name?: string }) => {
  return (
    <Breadcrumb className="mt-2">
      <BreadcrumbList className="text-xs">
        <BreadcrumbItem>
          <BreadcrumbLink href="/">
            <MdHomeFilled className="text-black dark:text-white" size={15} />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink
            href="/authors"
            className="text-black dark:text-white"
          >
            Authors
          </BreadcrumbLink>
        </BreadcrumbItem>

        {name && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{name}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default ProfileCrumb;
