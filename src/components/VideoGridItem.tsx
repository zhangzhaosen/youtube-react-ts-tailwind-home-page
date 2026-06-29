import { useEffect, useRef, useState } from "react";
import { formatDuration } from "../utils/formatDuration";
import { formatTimeAgo } from "../utils/formatTimeAgo";

type VideoGridItemProps = {
  id: string;
  title: string;
  channel: {
    id: string
    name: string
    profileUrl: string
  },
  views: number
  postedAt: Date
  duration: number
  thumbnailUrl: string
  videoUrl: string

}

const VIEW_FORMATER = new Intl.NumberFormat(undefined, {
  notation: 'compact',
})
export function VideoGridItem({ id, title, channel, views, postedAt, duration, thumbnailUrl, videoUrl }: VideoGridItemProps) {

  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (videoRef.current == null) return

    if (isVideoPlaying) {
      videoRef.current.currentTime = 0
      videoRef.current.play()
    } else {
      videoRef.current.pause()
    }
  }, [isVideoPlaying])

  return (
    <div className="flex flex-col gap-2"
      onMouseEnter={() => {
        setIsVideoPlaying(true)
      }}
      onMouseLeave={() => {
        setIsVideoPlaying(false)
      }}
    >
      <a href={`/watch?v=${id}`} className=
        "relative aspect-video">
        <img src={thumbnailUrl} alt={title}
          className={
            `w-full h-full object-cover  
            ${isVideoPlaying ? 'rounded-none' : 'rounded-xl'}
            transition-[border-radius] duration-200
            `
            } />
        <div className="absolute bottom-1 right-1 bg-secondary-dark text-secondary
      text-sm px-0.5 rounded">
          {formatDuration(duration)}
        </div>
        <video className={
          `block h-full object-cover inset-0 absolute
          transition-opacity duration-200 
          ${isVideoPlaying ? 'opacity-100 delay-200' : 'opacity-0'}
        `}
          ref={videoRef} muted playsInline src={videoUrl} />
      </a>
      <div className="flex gap-2">
        <a href={`/@${channel.id}`}>
          <img src={channel.profileUrl} alt={channel.name}
            className="w-12 h-12 rounded-full" />
        </a>
        <div className="flex flex-col">
          <a href={`/watch?v=${id}`} className="font-bold">
            {title}
          </a>
          <a href={`/@${channel.id}`} className="text-secondary-text text-sm">
            {channel.name}
          </a>
          <div className="text-secondary-text text-sm">
            {VIEW_FORMATER.format(views)} Views · {formatTimeAgo(postedAt)}
          </div>
        </div>
      </div>

    </div>
  )
}