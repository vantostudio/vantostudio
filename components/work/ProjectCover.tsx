import Image from "next/image";

type CoverProps = { image: string; imageAlt: string; sizes: string; priority?: boolean };

export function ProjectCover({ image, imageAlt, sizes, priority }: CoverProps) {
  return (
    <div className="project-cover">
      <Image src={image} alt={imageAlt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
    </div>
  );
}
