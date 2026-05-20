interface InitialsAvatarProps {
  name: string;
  className?: string;
}

export default function InitialsAvatar({
  name,
  className = '',
}: InitialsAvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-blue-600 font-bold text-white select-none ${className}`}
      role="img"
      aria-label={`${name} avatar`}
    >
      {initials}
    </div>
  );
}
