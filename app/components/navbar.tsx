import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="p-4 bg-gray-600">
      <Link href="/" className="mr-4">Home</Link>
      <Link href="/detect" className="mr-4">Detect</Link>
      <Link href="/history" className="mr-4">History</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}
