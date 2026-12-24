"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Section, SectionTitle } from "@/components/ui/Section";
import { CONTACT_HREF, sectionIds } from "@/data/navigation";
import {
  featuredWorkIds,
  reelWorkIds,
  workCategories,
  works,
  worksCopy,
  worksLabels,
  type Work,
} from "@/data/works";
import { getVideoEmbedUrl } from "@/lib/video";
import { cn } from "@/lib/utils";

const byId = (id: string) => works.find((work) => work.id === id);
const featured = featuredWorkIds.map(byId).filter((work): work is Work => Boolean(work));
const reels = reelWorkIds.map(byId).filter((work): work is Work => Boolean(work));
const shownIds = new Set<string>([...featuredWorkIds, ...reelWorkIds]);
const moreThumbs = works.filter((work) => work.category === "thumbnails" && !shownIds.has(work.id));

/**
 * Radovi složeni kao YouTube feed: thumbnail ostaje čist, a naslov i kanal stoje ispod.
 * Koje kartice se vide: `featuredWorkIds` i `reelWorkIds` u `data/works.ts`.
 */
export function Works() {
  const [selected, setSelected] = useState<Work | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [lead, ...rest] = featured;

  const extra = showAll ? moreThumbs : moreThumbs.slice(0, 2);
  const thumbs = [...featured, ...extra];
  const group = selected?.videoFile ? reels : thumbs;
  const index = selected ? group.findIndex((work) => work.id === selected.id) : -1;
  const move = (step: number) => setSelected(group[(index + step + group.length) % group.length]);

  return (
    <Section id={sectionIds.works}>
      <SectionTitle id={sectionIds.works} title={worksCopy.title} lead={worksCopy.subtitle} />

      <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {lead ? (
          <li className="sm:col-span-2 lg:row-span-2">
            <ThumbCard work={lead} large onOpen={() => setSelected(lead)} />
          </li>
        ) : null}
        {rest.map((work) => (
          <li key={work.id}>
            <ThumbCard work={work} onOpen={() => setSelected(work)} />
          </li>
        ))}
        {extra.map((work) => (
          <li key={work.id}>
            <ThumbCard work={work} onOpen={() => setSelected(work)} />
          </li>
        ))}
      </ul>

      {moreThumbs.length > 2 ? (
        <div className="mt-10 flex justify-center">
          <Button variant="secondary" onClick={() => setShowAll((open) => !open)} aria-expanded={showAll}>
            {showAll ? worksLabels.hideAll : `${worksLabels.seeAll} (${works.filter((w) => w.category === "thumbnails").length})`}
          </Button>
        </div>
      ) : null}

      <h3 className="mb-6 mt-16 font-heading text-2xl font-black uppercase italic tracking-tight sm:text-3xl">
        {worksLabels.shortForm}
      </h3>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 lg:grid-cols-4">
        {reels.map((work) => (
          <li key={work.id}>
            <ReelCard work={work} onOpen={() => setSelected(work)} />
          </li>
        ))}
      </ul>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        label={selected ? `${selected.client}: ${selected.title}` : worksLabels.open}
        closeLabel={worksLabels.close}
      >
        {selected ? (
          <WorkDetails
            key={selected.id}
            work={selected}
            onClose={() => setSelected(null)}
            onMove={index >= 0 && group.length > 1 ? move : undefined}
          />
        ) : null}
      </Modal>
    </Section>
  );
}

function Avatar({ work, large }: { work: Work; large?: boolean }) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-ghost-raised font-bold text-ghost-sky",
        large ? "size-12 text-lg" : "size-9 text-sm",
      )}
    >
      {work.avatar ? (
        <Image src={work.avatar} alt="" fill sizes="48px" className="object-cover object-[center_25%]" />
      ) : (
        work.client.trim().charAt(0).toUpperCase()
      )}
    </span>
  );
}

function Caption({ work, large }: { work: Work; large?: boolean }) {
  return (
    <span className="mt-3 flex items-start gap-3">
      <Avatar work={work} large={large} />
      <span className="min-w-0">
        <span className={cn("block font-semibold leading-snug text-white", large ? "text-xl sm:text-2xl" : "text-[0.95rem]")}>
          {work.title}
        </span>
        <span className={cn("mt-0.5 block text-zinc-400", large ? "text-base" : "text-sm")}>{work.client}</span>
      </span>
    </span>
  );
}

function ThumbCard({ work, onOpen, large }: { work: Work; onOpen: () => void; large?: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${worksLabels.open}: ${work.client}, ${work.title}`}
      className="group block w-full rounded-2xl text-left"
    >
      <span className="work-frame relative block aspect-video overflow-hidden rounded-xl bg-ghost-surface">
        <Image
          src={work.image}
          alt=""
          fill
          sizes={large ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover"
        />
      </span>
      <Caption work={work} large={large} />
    </button>
  );
}

/** Klip se učitava i vrti samo dok je na ekranu. Pun kvalitet i zvuk su u modalu. */
function ReelCard({ work, onOpen }: { work: Work; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${worksLabels.playVideo}: ${work.client}, ${work.title}`}
      className="group block w-full rounded-2xl text-left"
    >
      <span className="work-frame relative block aspect-[9/16] overflow-hidden rounded-xl bg-ghost-surface">
        <video
          ref={ref}
          src={work.previewFile}
          poster={work.image}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-black/65 transition-colors group-hover:bg-[#2563eb]"
        >
          <Play className="size-4 translate-x-px fill-current" />
        </span>
      </span>
      <Caption work={work} />
    </button>
  );
}

function WorkDetails({ work, onClose, onMove }: { work: Work; onClose: () => void; onMove?: (step: number) => void }) {
  const embedUrl = work.videoUrl ? getVideoEmbedUrl(work.videoUrl) : null;
  const category = workCategories.find((item) => item.id === work.category);

  useEffect(() => {
    if (!onMove) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLVideoElement) return;
      if (event.key === "ArrowRight") onMove(1);
      if (event.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onMove]);

  return (
    <div>
      <div className={cn("relative bg-black", work.videoFile ? "mx-auto h-[min(70dvh,46rem)] w-full" : "aspect-video w-full")}>
        {work.videoFile ? (
          <video
            src={work.videoFile}
            poster={work.image}
            controls
            autoPlay
            playsInline
            title={`${work.client}: ${work.title}`}
            className="absolute inset-0 size-full object-contain"
          />
        ) : embedUrl ? (
          <iframe
            src={embedUrl}
            title={`${work.client}: ${work.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <Image
            src={work.image}
            alt={`${work.client}: ${work.title}`}
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-contain"
          />
        )}
      </div>

      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <Avatar work={work} large />
          <div>
            <h3 className="text-xl font-bold leading-tight sm:text-2xl">{work.title}</h3>
            <p className="mt-1 text-zinc-400">
              {work.client}
              {category ? `, ${category.label.toLowerCase()}` : null}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {onMove ? (
            <>
              <Button variant="secondary" size="sm" className="w-11 px-0" aria-label="Prethodni rad" onClick={() => onMove(-1)}>
                <ChevronLeft className="size-5 shrink-0" aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="sm" className="w-11 px-0" aria-label="Sledeći rad" onClick={() => onMove(1)}>
                <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
              </Button>
            </>
          ) : null}
          {work.liveUrl ? (
            <ButtonLink href={work.liveUrl} variant="secondary" size="sm">
              {worksLabels.visitSite}
              <ExternalLink className="size-4" aria-hidden="true" />
            </ButtonLink>
          ) : null}
          <ButtonLink href={CONTACT_HREF} size="sm" onClick={onClose}>
            {worksLabels.wantThis}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
