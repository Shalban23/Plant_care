import { useState } from 'react';

function getInitials(name = 'Maya Lin') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'GS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function UserAvatar({ src, name = 'Maya Lin', className = 'w-10 h-10' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        aria-label={`${name} avatar`}
        className={`${className} rounded-full bg-primary-container text-primary border border-outline flex items-center justify-center font-title text-label-lg font-semibold shrink-0 select-none`}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} profile avatar`}
      onError={() => setFailed(true)}
      className={`${className} rounded-full object-cover shrink-0`}
    />
  );
}

export default UserAvatar;
