// app/page.js
import Link from "next/link";

export default function HomePage() {
  // This is the homepage. I'm just explaining what this little project does.
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Welcome 👋</h2>

      <p className="text-sm text-slate-300">
        This is a small project I built while learning React and the Next.js App
        Router. It has:
      </p>

      <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
        <li>A shared layout with a header and navigation.</li>
        <li>
          A Topics page that uses an async Server Component to fetch a list of
          things I wanted to learn.
        </li>
        <li>
          A Client Component that lets me filter topics and mark them as
          completed.
        </li>
      </ul>

      <p className="text-sm text-slate-300">
        I can jump straight to the{" "}
        <Link href="/topics" className="text-sky-400 underline">
          Topics page
        </Link>{" "}
        to see it in action.
      </p>
    </section>
  );
}


