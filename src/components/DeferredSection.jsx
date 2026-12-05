import { Suspense, useEffect, useRef, useState } from "react";
import { SECTION_MOUNTED_EVENT, UNLOCK_SECTIONS_EVENT } from "../utils/sectionEvents";

function LoadedNotifier({ id }) {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(SECTION_MOUNTED_EVENT, { detail: id }));
  }, [id]);
  return null;
}

export default function DeferredSection({
  id,
  minHeight = "220px",
  rootMargin = "120px 0px",
  children,
}) {
  const [mounted, setMounted] = useState(() => {
    if (typeof window === "undefined") return false;
    return Boolean(window.location.hash);
  });
  const hostRef = useRef(null);

  useEffect(() => {
    if (mounted) return undefined;

    const mountNow = () => setMounted(true);
    const el = hostRef.current;
    let observer;

    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setMounted(true);
            observer.disconnect();
          }
        },
        { rootMargin },
      );
      observer.observe(el);
    }

    window.addEventListener(UNLOCK_SECTIONS_EVENT, mountNow);
    window.addEventListener("hashchange", mountNow);
    return () => {
      observer?.disconnect();
      window.removeEventListener(UNLOCK_SECTIONS_EVENT, mountNow);
      window.removeEventListener("hashchange", mountNow);
    };
  }, [id, mounted, rootMargin]);

  if (!mounted) {
    return (
      <div
        ref={hostRef}
        id={id}
        data-deferred="true"
        style={{ minHeight }}
        aria-hidden="true"
      />
    );
  }

  return (
    <Suspense fallback={<div id={id} data-deferred="true" style={{ minHeight }} aria-hidden="true" />}>
      {children}
      <LoadedNotifier id={id} />
    </Suspense>
  );
}
