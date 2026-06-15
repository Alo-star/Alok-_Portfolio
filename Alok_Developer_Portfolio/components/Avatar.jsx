import Image from "next/image";

const Avatar = () => {
  return (
    <div className="hidden xl:flex xl:max-w-none pointer-events-none select-none">
      <Image
        src="/edited-photo (5).png"
        alt="Alok Chakraborty"
        width={737}
        height={678}
        className="translate-z-0 w-full h-full object-cover object-top"
        priority
      />
    </div>
  );
};

export default Avatar;