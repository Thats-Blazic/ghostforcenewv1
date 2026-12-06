"use client";

import { ExternalLink, Play, TrendingUp } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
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
 * Izdvojeni thumbnail-i i četiri kratka formata.
 * Koje kartice se vide: `featuredWorkIds` i `reelWorkIds` u `data/works.ts`.
 */
export function Works() {
  const [selected, setSelected] = useState<Work | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [lead, sideA, sideB, ...restFeatured] = featured;

  return (
    <Section id={sectionIds.works} containerClassName="max-w-7xl">
      <Reveal className="mb-8 max-w-4xl sm:mb-10">
        <h2
          id={`${sectionIds.works}-naslov`}
          className="text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {worksCopy.title.replace(/\*/g, "")}
        </h2>
      </Reveal>

      {lead ? (
        <div className="grid items-stretch gap-3 lg:grid-cols-[1.7fr_1fr]">
          <ShowcaseCard work={lead} large onOpen={() => setSelected(lead)} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {sideA ? <ShowcaseCard work={sideA} onOpen={() => setSelected(sideA)} /> : null}
            {sideB ? <ShowcaseCard work={sideB} onOpen={() => setSelected(sideB)} /> : null}
          </div>
        </div>
      ) : null}

      {restFeatured.length > 0 ? (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {restFeatured.map((work) => (
            <li key={work.id}>
              <ShowcaseCard work={work} onOpen={() => setSelected(work)} />
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-12">
        <h3 className="text-left text-sm font-semibold text-white sm:text-base">{worksLabels.shortForm}</h3>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {reels.map((work) => (
            <li key={work.id}>
              <ShowcaseCard work={work} reel onOpen={() => setSelected(work)} />
            </li>
          ))}
        </ul>
      </div>

      {moreThumbs.length > 0 ? (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((open) => !open)}
            aria-expanded={showAll}
            className="inline-flex h-12 items-center rounded-full bg-ghost-gradient-strong px-6 text-sm font-semibold text-white shadow-[0_12px_34px_-12px_rgba(37,99,235,0.85)] transition hover:brightness-110"
          >
            {showAll ? worksLabels.hideAll : worksLabels.seeAll}
          </button>
        </div>
      ) : null}

      {showAll ? (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {moreThumbs.map((work) => (
            <li key={work.id}>
              <ShowcaseCard work={work} onOpen={() => setSelected(work)} />
            </li>
          ))}
        </ul>
      ) : null}

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        label={selected ? `${selected.client}: ${selected.title}` : worksLabels.open}
        closeLabel={worksLabels.close}
      >
        {selected ? <WorkDetails work={selected} onClose={() => setSelected(null)} /> : null}
      </Modal>
    </Section>
  );
}

function ResultLine({ client, result }: { client?: string; result: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold">
      <TrendingUp className="size-4 shrink-0 text-ghost-purple" aria-hidden="true" />
      <span>
        {client ? <span className="text-white">{client}: </span> : null}
        <span className="text-gradient">{result}</span>
      </span>
    </span>
  );
}

function ShowcaseCard({
  work,
  onOpen,
  large = false,
  reel = false,
}: {
  work: Work;
  onOpen: () => void;
  large?: boolean;
  reel?: boolean;
}) {
  const initial = work.client.trim().charAt(0).toUpperCase();

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${worksLabels.open}: ${work.client}, ${work.title}`}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[1.35rem] bg-[#0b1020] text-left shadow-[0_18px_40px_-24px_rgba(0,0,0,0.85)]",
        reel ? "aspect-[9/16]" : large ? "aspect-video lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-video",
      )}
    >
      {work.videoFile ? (
        <video
          src={work.videoFile}
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
      ) : (
        <Image
          src={work.image}
          alt=""
          fill
          sizes={large ? "(min-width: 1024px) 720px, 100vw" : reel ? "240px" : "(min-width: 1024px) 320px, 50vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />

      <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-black/55 py-1 pl-1 pr-3 text-xs font-semibold text-white backdrop-blur-md">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ghost-gradient-strong text-[11px] font-bold">
          {initial}
        </span>
        <span className="truncate">{work.client}</span>
      </span>

      {reel ? (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white/30"
        >
          <Play className="size-5 translate-x-0.5 fill-current" />
        </span>
      ) : null}

      <span className="absolute inset-x-3 bottom-3 flex flex-col items-start gap-1.5">
        <span className="rounded-full bg-ghost-gradient-strong px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
          {reel ? worksLabels.reelTag : worksLabels.thumbnailTag}
        </span>
        <span className={cn("font-bold leading-tight text-white", large ? "text-lg sm:text-2xl" : "text-sm sm:text-base")}>
          {work.title}
        </span>
      </span>
    </button>
  );
}

function WorkDetails({ work, onClose }: { work: Work; onClose: () => void }) {
  const embedUrl = work.videoUrl ? getVideoEmbedUrl(work.videoUrl) : null;
  const category = workCategories.find((item) => item.id === work.category);

  return (
    <div>
      <div className={cn("relative w-full bg-black", work.videoFile ? "mx-auto aspect-[9/16] max-w-sm" : "aspect-video")}>
        {work.videoFile ? (
          <video
            src={work.videoFile}
            controls
            autoPlay
            playsInline
            title={`${work.client}: ${work.title}`}
            className="absolute inset-0 size-full bg-black object-contain"
          />
        ) : embedUrl ? (
          // iframe postoji samo dok je modal otvoren, pa se video učitava tek na klik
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

      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div className="flex flex-col gap-1.5">
          {category ? (
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ghost-muted">
              {category.label}
            </p>
          ) : null}
          <h3 className="font-heading text-xl font-bold sm:text-2xl">{work.client}</h3>
          <p className="text-ghost-muted">{work.title}</p>
          <ResultLine result={work.result} />
        </div>
        <div className="flex flex-wrap gap-3">
          {work.liveUrl ? (
            <ButtonLink href={work.liveUrl} variant="secondary" size="sm">
              {worksLabels.visitSite}
              <ExternalLink className="size-4" aria-hidden="true" />
            </ButtonLink>
          ) : null}
          {work.videoUrl && !embedUrl ? (
            <ButtonLink href={work.videoUrl} variant="secondary" size="sm">
              {worksLabels.playVideo}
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
