import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/" className="brand">
        Mink<b>Loom</b>
      </Link>
      <Link className="navlink" href="/#start">
        Start a build
      </Link>
    </nav>
  );
}
