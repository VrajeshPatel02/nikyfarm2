interface ArchivistBadgeProps {
  text: string;
  className?: string;
}

export default function ArchivistBadge({ text, className = "" }: ArchivistBadgeProps) {
  return (
    <div className={`inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-container text-secondary font-serif text-sm italic tracking-tight shadow-sm ${className}`}>
      {text}
    </div>
  );
}
