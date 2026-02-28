import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <p>&copy; 2025 MinkLoom Ltd. All rights reserved. Company No. 17059830</p>
        <div className="footer-links">
          <Link href="/terms">Terms of Service</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
