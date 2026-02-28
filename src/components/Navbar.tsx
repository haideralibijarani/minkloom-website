import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          Mink<span>Loom</span>
        </Link>
        <div className="nav-links">
          <Link href="/#about">About</Link>
          <Link href="/#product">Product</Link>
          <Link href="/#founder">Founder</Link>
          <Link href="/#company">Company</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
