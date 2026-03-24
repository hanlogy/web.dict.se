import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Image
        className="dark:invert"
        src="/logo.png"
        alt="Next.js logo"
        width={100}
        height={20}
        priority
      />
      <div className="mt-8 text-2xl">Coming soon!</div>
    </div>
  );
}
