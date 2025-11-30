// app/topics/TopicBoard.js
"use client";

import { useState } from "react";

// This component handles all the client-side interaction:
// - filtering topics
// - marking topics as done / not done
//
// Because I need React hooks and browser interactivity here,
// this has to be a Client Component, so I add "use client" at the top.

export default function TopicBoard({ topics }) {
  // This is the currently selected area filter.
  // It can be "All", "React", "Next.js", or "Git".
  const [selectedArea, setSelectedArea] = useState("All");

  // This keeps track of which topics I've marked as completed.
  // I store the ids of the completed topics in this array.
  const [completedIds, setCompletedIds] = useState([]);

  // These are the possible areas I want to filter by.
  const areas = ["React", "Next.js", "Git"];

  // This runs when I click the "Mark as done" / "Mark as not done" button.
  function toggleCompleted(id) {
    // If the topic is already completed, remove it from the list.
    // If it isn't completed yet, add it to the list.
    if (completedIds.includes(id)) {
      setCompletedIds(completedIds.filter((topicId) => topicId !== id));
    } else {
      setCompletedIds([...completedIds, id]);
    }
  }

  // Here I decide which topics to show based on the selected area.
  // If "All" is selected, I show everything. Otherwise I filter by area.
  const visibleTopics =
    selectedArea === "All"
      ? topics
      : topics.filter((topic) => topic.area === selectedArea);

  return (
    <div className="space-y-4">
      {/* Filter buttons so I can switch between React / Next.js / Git / All */}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-400">Filter by area:</span>

        {/* Button for "All" topics */}
        <button
          onClick={() => setSelectedArea("All")}
          className={`rounded-full border px-3 py-1 ${
            selectedArea === "All"
              ? "border-sky-400 text-sky-300"
              : "border-slate-700 text-slate-200"
          }`}
        >
          All
        </button>

        {/* One button for each specific area */}
        {areas.map((area) => (
          <button
            key={area}
            onClick={() => setSelectedArea(area)}
            className={`rounded-full border px-3 py-1 ${
              selectedArea === area
                ? "border-sky-400 text-sky-300"
                : "border-slate-700 text-slate-200"
            }`}
          >
            {area}
          </button>
        ))}
      </div>

      {/* Small summary so I can see how many topics I'm viewing and how many I've finished */}
      <div className="text-xs text-slate-400">
        Showing {visibleTopics.length} topic
        {visibleTopics.length === 1 ? "" : "s"}. Completed{" "}
        {completedIds.length} / {topics.length}.
      </div>

      {/* Cards for each visible topic */}
      <div className="grid gap-3 md:grid-cols-2">
        {visibleTopics.map((topic) => {
          const isCompleted = completedIds.includes(topic.id);

          return (
            <article
              key={topic.id}
              className="flex flex-col justify-between rounded-lg border border-slate-800 p-3"
            >
              <div className="space-y-1">
                {/* Top row: area + difficulty */}
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    {topic.area}
                  </span>
                  <DifficultyBadge level={topic.difficulty} />
                </div>

                {/* Title, with a checkmark if I've completed it */}
                <h3 className="text-sm font-semibold">
                  {isCompleted ? "✅ " : ""}
                  {topic.title}
                </h3>

                {/* Short description of what this topic is about */}
                <p className="text-xs text-slate-300">{topic.description}</p>
              </div>

              {/* Button to toggle whether I've finished this topic */}
              <button
                onClick={() => toggleCompleted(topic.id)}
                className={`mt-3 self-start rounded-md border px-3 py-1 text-xs font-medium ${
                  isCompleted
                    ? "border-emerald-500 text-emerald-300"
                    : "border-slate-600 text-slate-200"
                }`}
              >
                {isCompleted ? "Mark as not done" : "Mark as done"}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

// Small helper component to show the difficulty as a badge.
function DifficultyBadge({ level }) {
  let label = "";

  // I'm keeping this simple and explicit so it's easy for me to read later.
  if (level === "easy") {
    label = "Easy";
  } else if (level === "medium") {
    label = "Medium";
  } else {
    label = "Hard";
  }

  return (
    <span className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
      {label}
    </span>
  );
}
