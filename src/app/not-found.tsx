import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[85vh] place-items-center pt-24 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 font-display text-[clamp(4rem,16vw,12rem)] font-bold uppercase leading-[0.85] tracking-[-0.05em] text-paper">
          Lost<span className="text-electric">.</span>
        </h1>
        <p className="mt-6 text-mute">This page doesn&apos;t exist, or it hasn&apos;t been automated yet.</p>
        <Link href="/" className="btn btn-primary mt-10">
          Back home
        </Link>
      </div>
    </section>
  );
}
