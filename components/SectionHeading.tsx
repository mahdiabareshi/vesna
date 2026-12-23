import Reveal from "./anim/Reveal";
import DrawLine from "./anim/DrawLine";

type Props = {
  eyebrow?: string;
  title: string;
  desc?: string;
  align?: "start" | "center";
};

export default function SectionHeading({ eyebrow, title, desc, align = "center" }: Props) {
  const centered = align === "center";
  return (
    <Reveal
      className={`flex flex-col gap-2 ${centered ? "items-center text-center" : "items-start text-start"}`}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl md:text-[2rem] font-extrabold text-olive-deep leading-snug">
        {title}
      </h2>
      <DrawLine />
      {desc && <p className="text-sm text-muted leading-6 max-w-lg">{desc}</p>}
    </Reveal>
  );
}
