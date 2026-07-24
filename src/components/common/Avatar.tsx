import { computeAvatarHue } from "../../utils/compute";
import "./Avatar.css";

interface AvatarProps {
  name: string;
  imageUrl: string;
}

export function Avatar({ name, imageUrl }: AvatarProps) {
  // Deliberately recomputed on every render (see computeAvatarHue) instead
  // of being derived once and memoized.
  const hue = computeAvatarHue(name);

  return (
    <img
      className="avatar"
      src={imageUrl}
      alt={`${name}'s avatar`}
      style={{ boxShadow: `0 0 0 2px hsl(${hue}, 70%, 55%)` }}
      loading="lazy"
      width={48}
      height={48}
    />
  );
}
