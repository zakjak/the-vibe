import Link from "next/link";

type NavLink = {
  name: "";
  href: "";
};

type NavbarLargeLinksProps = {
  navLinks: NavLink[];
};

const NavbarSmallLinks = ({ navLinks }: NavbarLargeLinksProps) => {
  return (
    <div className="text-sm flex lg:hidden text-zinc-800 dark:text-white h-8 w-full">
      <div className="flex items-center justify-center w-full">
        <div className="w-[90%] flex gap-2 my-auto no-scrollbar overflow-x-auto justify-center">
          {navLinks.map((link) => (
            <Link className="hover:underline" key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavbarSmallLinks;
