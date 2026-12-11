const REPEAT_COUNT = 6;

function MarqueeSegment({ texto }: { texto: string }) {
  return (
    <div className="flex flex-1 items-center justify-around gap-8 px-4 whitespace-nowrap">
      {Array.from({ length: REPEAT_COUNT }, (_, i) => (
        <span key={i}>{texto}</span>
      ))}
    </div>
  );
}

const PromoHeader = ({ texto }: { texto: string }) => {
  return (
    <div
      className="group overflow-hidden bg-surface-promo py-2 text-promo text-foreground-promo uppercase"
      role="marquee"
    >
      <div aria-hidden="true" className="mask-x-from-5 mask-x-to-0 motion-reduce:hidden">
        <div className="flex w-max min-w-[200%] motion-safe:animate-marquee motion-safe:will-change-transform group-hover:[animation-play-state:paused]">
          <MarqueeSegment texto={texto} />
          <MarqueeSegment texto={texto} />
        </div>
      </div>
      <span className="sr-only motion-reduce:not-sr-only motion-reduce:block motion-reduce:px-4 motion-reduce:text-center motion-reduce:wrap-anywhere">
        {texto}
      </span>
    </div>
  );
};

export default PromoHeader;
