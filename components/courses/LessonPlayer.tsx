import { publicMediaUrl, getYouTubeEmbedUrl } from "@/lib/courses";

interface Props {
  url: string;
  title: string;
}

export default function LessonPlayer({ url, title }: Props) {
  const videoUrl = publicMediaUrl(url);

  if (!videoUrl) {
    return (
      <div className="grid aspect-video place-items-center rounded-xl bg-black text-white">
        Video unavailable
      </div>
    );
  }

  const youtubeUrl = getYouTubeEmbedUrl(videoUrl);

  return (
    <div className="aspect-video overflow-hidden rounded-xl bg-black">
      {youtubeUrl ? (
        <iframe
          src={youtubeUrl}
          title={title}
          className="size-full"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video src={videoUrl.href} className="size-full" controls playsInline />
      )}
    </div>
  );
}
