export default function PollPage({ params }: { params: { id: string } }) {
  return <h1>Poll {params.id}</h1>;
}