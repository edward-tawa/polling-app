import Link from 'next/link';
import Navbar from '../components/Navbar';
import PollCard from '../components/PollCard';
import Button from '../components/ui/Button';

export default function PollsPage() {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto py-8">
        <div className="flex justify-end mb-4">
          <Link href="/polls/create">
            <Button>Create New Poll</Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <PollCard />
          <PollCard />
          <PollCard />
        </div>
      </div>
    </div>
  );
}