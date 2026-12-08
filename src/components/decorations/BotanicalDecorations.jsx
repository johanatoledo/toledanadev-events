
import Image from "next/image";

export default function BotanicalDecorations({
  decorations,
  className = "",
}) {
  if (!decorations) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">

      {decorations.leftBranch && (
        <div className="absolute  -top-10 h-60 w-40  sm:h-80 sm:w-56">
          <Image
            src={decorations.leftBranch}
            alt=""
            fill
            sizes="(max-width: 640px) 160px, 224px"
            className="object-contain object-top-left"
          />
        </div>
      )}

      {decorations.rightBranch && (
        <div className="absolute -bottom-10 -right-10 h-60 w-40 opacity-70 sm:h-80 sm:w-56">
          <Image
            src={decorations.rightBranch}
            alt=""
            fill
            sizes="(max-width: 640px) 160px, 224px"
            className="object-contain object-bottom-right"
          />
        </div>
      )}

    </div>
  );
}
