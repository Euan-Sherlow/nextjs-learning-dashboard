// app/topics/page.js

import TopicBoard from "./TopicBoard";

// This function runs on the server and fetches my topics from my own API route.
// I'm using an absolute URL (http://localhost:3000) because I'm running this locally.
// In a real app I would swap this for the actual production URL or an environment variable.
async function getLearningTopics() {
  const res = await fetch("http://localhost:3000/api/topics", {
    // I don't want this data to be cached while I'm developing,
    // so I'm telling Next.js to always fetch fresh data.
    cache: "no-store",
  });

  if (!res.ok) {
    // For now I'm just throwing a simple error if the fetch fails.
    // Later I could handle this more gracefully in the UI.
    throw new Error("Failed to fetch topics");
  }

  const data = await res.json();
  // My API returns { topics: [...] } so I grab the topics property.
  return data.topics;
}

// Because this file is app/topics/page.js, this component is my /topics page.
export default async function TopicsPage() {
  // Here I fetch the topics on the server side using fetch().
  const topics = await getLearningTopics();

  // I pass the topics into a Client Component (TopicBoard)
  // so that the interactive logic (filtering, clicking, etc.) lives there.
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">Topics</h2>
      <p className="text-sm text-slate-300">
        These are the main areas I focused on while going through the React and
        Next.js docs. I can filter by area and mark topics as completed.
      </p>

      <TopicBoard topics={topics} />
    </section>
  );
}
