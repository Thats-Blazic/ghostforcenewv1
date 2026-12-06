/**
 * Pretvara običan YouTube ili Vimeo link u embed adresu za <iframe>.
 * Podržano: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/shorts/ID,
 * youtube.com/embed/ID i vimeo.com/ID.
 * Vraća `null` ako link nije prepoznat.
 */
export function getVideoEmbedUrl(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "");

  if (host === "youtu.be") {
    const id = parsed.pathname.slice(1).split("/")[0];
    return id ? youtubeEmbed(id) : null;
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const fromQuery = parsed.searchParams.get("v");
    if (fromQuery) return youtubeEmbed(fromQuery);

    const match = parsed.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/);
    return match ? youtubeEmbed(match[1]) : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const match = parsed.pathname.match(/(\d+)/);
    return match ? `https://player.vimeo.com/video/${match[1]}?autoplay=1&dnt=1` : null;
  }

  return null;
}

function youtubeEmbed(id: string): string {
  // youtube-nocookie: bez kolačića za praćenje dok posetilac ne pusti video
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
}
