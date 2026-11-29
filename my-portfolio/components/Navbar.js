import Link from "next/link";

// The top menu. Link is the Next.js way to move between pages.
export default function Navbar() {
  return (
    <header className="navbar">
      <Link href="/" className="logo">
        Bushra
      </Link>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
