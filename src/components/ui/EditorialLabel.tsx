interface EditorialLabelProps {
  index?: string;
  label: string;
  className?: string;
}

export function EditorialLabel({
  index,
  label,
  className = "",
}: EditorialLabelProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {index && (
        <span className="font-mono-micro text-[11px] tracking-[0.22em] text-[#d4af37]">
          {index}
        </span>
      )}
      <span className="h-[1px] w-7 bg-[#d4af37]/50" aria-hidden="true" />
      <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8f9bc0]">
        {label}
      </span>
    </div>
  );
}
