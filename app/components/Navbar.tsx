import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/polls" className="text-2xl font-bold">
          Polling App
        </Link>
        <div>
          <Link href="/auth/sign-in" className="mr-4">
            Sign In
          </Link>
          <Link href="/auth/sign-up">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}