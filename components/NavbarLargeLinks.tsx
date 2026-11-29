import Link from "next/link";

type NavLink = {
  name: "";
  href: "";
};

type NavbarLargeLinksProps = {
  navLinks: NavLink[];
};

const NavbarLargeLinks = ({ navLinks }: NavbarLargeLinksProps) => {
  return (
    <div className="text-xs lg:text-sm lg:flex gap-2 items-center hidden">
      {navLinks.map((link) => (
        <Link key={link.name} href={link.href}>
          {link.name}
        </Link>
      ))}
    </div>
  );
};

export default NavbarLargeLinks;
