const priceFormat = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "code",
});

export function formatCoursePrice(price: number | string) {
  return priceFormat.format(Number(price));
}

export function formatCourseDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;

  const parts = [];
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);
  if (remainder || seconds === 0) parts.push(`${remainder}s`);
  return parts.join(" ");
}

export function publicMediaUrl(value: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (
      ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    ) {
      return url;
    }
  } catch {
    return null;
  }

  return null;
}

export function courseAvatarUrl(value: string | null) {
  const url = publicMediaUrl(value);
  if (!url || url.hostname !== "res.cloudinary.com") return url?.href;

  // Keep signed URLs intact and resize after any existing transformations.
  const upload = url.pathname.match(/^\/[^/]+\/image\/upload\/(?!s--)/);
  if (upload && !url.searchParams.has("__cld_token")) {
    const version = url.pathname.search(/\/v\d+\//);
    const offset = version < 0 ? upload[0].length : version + 1;
    const transform = "c_fill,g_auto,h_80,w_80/q_auto/f_auto/";
    url.pathname =
      url.pathname.slice(0, offset) + transform + url.pathname.slice(offset);
  }

  return url.href;
}

const youtubeHosts = [
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "www.youtube-nocookie.com",
];

export function getYouTubeEmbedUrl(url: URL) {
  if (!youtubeHosts.includes(url.hostname)) return null;

  const [, path, videoId] = url.pathname.split("/");
  let id = url.searchParams.get("v");
  if (url.hostname === "youtu.be") {
    id = path;
  } else if (["embed", "shorts", "live"].includes(path)) {
    id = videoId;
  }

  if (!id || !/^[\w-]{11}$/.test(id)) return null;
  return `https://www.youtube-nocookie.com/embed/${id}`;
}
