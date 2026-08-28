import { Button } from "@/components/ui/button";

export function RegisterStub() {
  return (
    <section
      id="register"
      className="relative scroll-mt-8 border-t border-neutral-200 bg-neutral-50 px-6 py-20 text-center text-neutral-900 md:py-28"
    >
      <p className="text-[11px] uppercase tracking-[0.28em] text-coral">
        Registration
      </p>
      <h2 className="mt-3 font-serif text-3xl md:text-5xl">
        Registration opens soon
      </h2>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 md:text-base">
        Accord Youth Summit is getting its desk in order. Check back for
        delegate registration and committee announcements.
      </p>
      <Button
        disabled
        className="mt-8 rounded-full border border-neutral-300 bg-white px-8 text-neutral-500 opacity-80"
      >
        Register soon
      </Button>
    </section>
  );
}
