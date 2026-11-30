import { Mark } from "@/components/brand";
import { GlowButton } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-gutter text-center">
      <Mark className="h-16 w-16 text-dawn" />
      <h1 className="display mt-10 text-[clamp(2.8rem,7vw,6rem)] text-dawn">
        This page hasn&rsquo;t <span className="glow-text">glowed up</span> yet.
      </h1>
      <div className="mt-10">
        <GlowButton href="/">Back to home</GlowButton>
      </div>
    </section>
  );
}
