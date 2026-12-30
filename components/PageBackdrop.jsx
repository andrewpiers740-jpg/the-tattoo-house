import Image from 'next/image';

/** Photo behind a page header, hidden from screen readers when it has no alt text. The parent needs "relative isolate". */
export default function PageBackdrop({ src, alt = '', fill = false, className = 'opacity-40' }) {
  return (
    <div
      aria-hidden={alt ? undefined : true}
      className={`absolute inset-x-0 top-0 -z-10 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,black_35%,transparent)] ${fill ? 'h-full' : 'h-[480px]'}`}
    >
      <Image src={src} alt={alt} fill priority sizes="100vw" className={`object-cover ${className}`} />
    </div>
  );
}
