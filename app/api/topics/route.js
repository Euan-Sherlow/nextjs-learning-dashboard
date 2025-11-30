// app/api/topics/route.js
import { NextResponse } from "next/server";

// This is a simple API route that returns my learning topics as JSON.
// Right now I'm hard-coding the data, but I could swap this for a real database later.
export async function GET() {
  const topics = [
    {
      id: 1,
      area: "React",
      title: "React state and re-renders",
      description:
        "Understand how useState works, and how changing state causes React to re-render components.",
      difficulty: "medium",
    },
    {
      id: 2,
      area: "React",
      title: "Controlled form inputs",
      description:
        "Build a simple form where the input values are stored in React state instead of only in the DOM.",
      difficulty: "medium",
    },
    {
      id: 3,
      area: "Next.js",
      title: "App Router file-based routing",
      description:
        "Create a few routes using the app directory and see how layouts wrap pages.",
      difficulty: "easy",
    },
    {
      id: 4,
      area: "Next.js",
      title: "Server vs Client Components",
      description:
        "Decide which parts of the UI can be server-only and which parts need client interactivity.",
      difficulty: "hard",
    },
    {
      id: 5,
      area: "Next.js",
      title: "Data fetching in a Server Component",
      description:
        "Build a page that fetches data on the server and passes it into a client component.",
      difficulty: "medium",
    },
    {
      id: 6,
      area: "Next.js",
      title: "Caching and revalidation basics",
      description:
        "Read about how Next.js caches fetch calls and experiment with revalidate.",
      difficulty: "hard",
    },
    {
      id: 7,
      area: "Git",
      title: "Branching and merging",
      description:
        "Create a feature branch, make a few commits, then merge back into main and resolve a simple conflict.",
      difficulty: "easy",
    },
    {
      id: 8,
      area: "Git",
      title: "Rebasing workflow",
      description:
        "Practice rebasing a feature branch on top of main and push it back up cleanly.",
      difficulty: "hard",
    },
  ];

  // I wrap the topics in an object so it's easy to extend the response later if I want.
  return NextResponse.json({ topics });
}
