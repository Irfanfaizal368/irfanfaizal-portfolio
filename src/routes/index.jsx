import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import SiteNav from "@/components/site/SiteNav";
import Hero from "@/components/site/Hero";
import Statement from "@/components/site/Statement";
import ProjectsSection from "@/components/site/projects/ProjectsSection";
import ToolkitBoard from "@/components/site/ToolkitBoard";
import WhatIDo from "@/components/site/WhatIDo";
import Closing from "@/components/site/Closing";
import DetailsPanel from "@/components/site/DetailsPanel";
import { ComposeNote, NotesWall } from "@/components/site/NotesWidget";
import { countApprovedNotes, listApprovedNotes, submitNote } from "@/lib/server-fns";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Irfan Faizal — AI/ML, Generative AI & Full-Stack Engineer" },
      {
        name: "description",
        content:
          "Explore Irfan Faizal’s AI engineering projects, from contract retrieval to model evaluation, with source code, demos and benchmarks.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [wallOpen, setWallOpen] = useState(false);
  const [notes, setNotes] = useState([]);
  const [notesCount, setNotesCount] = useState(0);
  const [notesLoading, setNotesLoading] = useState(false);
  const sendNote = useServerFn(submitNote);
  const fetchApproved = useServerFn(listApprovedNotes);
  const countApproved = useServerFn(countApprovedNotes);

  const loadCount = () => countApproved().then(setNotesCount).catch(() => {});
  const loadNotes = async () => setNotes(await fetchApproved());

  // The count is one cheap query; the full wall is only fetched when it is opened.
  useEffect(() => {
    loadCount();
  }, []);

  const openWall = async () => {
    setWallOpen(true);
    setNotesLoading(true);
    try {
      await loadNotes();
    } catch {
      setNotes([]);
    } finally {
      setNotesLoading(false);
    }
  };

  const addNote = async (payload) => {
    const result = await sendNote({ data: payload });
    if (result.ok) await Promise.allSettled([loadCount(), loadNotes()]);
    return result;
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background paper-grain">
      <SiteNav
        onOpenDetails={() => setDetailsOpen(true)}
        onOpenNotes={() => setComposeOpen(true)}
        notesCount={notesCount}
      />

      <main>
        <Hero />
        <Statement />

        <ProjectsSection />

        <ToolkitBoard />
        <WhatIDo />
        <Closing
          onOpenDetails={() => setDetailsOpen(true)}
          onOpenNotes={openWall}
        />
      </main>

      <DetailsPanel open={detailsOpen} onClose={() => setDetailsOpen(false)} />

      <ComposeNote
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        onSubmit={addNote}
        onShowWall={() => {
          setComposeOpen(false);
          openWall();
        }}
      />
      <NotesWall
        open={wallOpen}
        onClose={() => setWallOpen(false)}
        notes={notes}
        loading={notesLoading}
        onCompose={() => {
          setWallOpen(false);
          setComposeOpen(true);
        }}
      />
    </div>
  );
}