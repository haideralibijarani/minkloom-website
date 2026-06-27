import Link from "next/link";

export default function Footer() {
  return (
    <footer className="wrap">
      <span className="brand">MinkLoom Ltd</span>
      <span>Applied AI Studio · Company No. 17059830</span>
      <span className="foot-links">
        <Link href="/terms">Terms</Link>
        <Link href="/privacy">Privacy</Link>
      </span>
    </footer>
  );
}
