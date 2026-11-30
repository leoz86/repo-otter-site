import { useEffect, useRef, useState } from "react";
import { FolderTree, HardDrive, LayoutGrid } from "lucide-react";
import { useI18n } from "../i18n";

const views = [
  { label: "navInterface", alt: "uiImgAlt", image: "app-list-v4.webp", icon: LayoutGrid },
  { label: "navSpace", alt: "spaceImgAlt", image: "app-space-root-v4.webp", icon: FolderTree },
  { label: "navReclaim", alt: "reclaimImgAlt", image: "app-reclaim-v4.webp", icon: HardDrive },
] as const;

export function HeroPreview() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const motion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.max(0, Math.min(1, 1 - element.getBoundingClientRect().top / (window.innerHeight * 0.78)));
      element.style.setProperty("--stage-progress", motion.matches ? String(progress) : "0");
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  const view = views[active]!;

  return (
    <div ref={stage} className="hero-stage">
      <div className="hero-window">
        <div className="hero-toolbar">
          <div className="window-lights" aria-hidden="true"><i /><i /><i /></div>
          <div className="hero-views" role="group" aria-label={t("uiEyebrow")}>
            {views.map((item, index) => (
              <button key={item.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
                <item.icon size={15} aria-hidden="true" />
                {t(item.label)}
              </button>
            ))}
          </div>
        </div>
        <img
          key={view.image}
          src={`/images/${view.image}`}
          alt={t(view.alt)}
          className="hero-screen"
          width={1200}
          height={768}
          fetchPriority={active === 0 ? "high" : "auto"}
        />
      </div>
    </div>
  );
}
