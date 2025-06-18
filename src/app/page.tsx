import { SignedIn, SignedOut } from "@clerk/nextjs";
import { getMyImages } from "~/server/queries";
import Image from "next/image";

export const dynamic = "force-dynamic";

async function Images () {
  const images = await getMyImages();

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {images.map((image) => (
        <div key={image.id} className="flex w-48 h-48 flex-col">
          <Image
            src={image.url}
            style={{ objectFit: "contain"}}
            width={192}
            height={192}
            alt={image.name}/>
          <div>{image.name}</div>
        </div>
      ))}
    </div>
  );
}

export default async function HomePage() {

  return (
    <main className="pt-12">
      <SignedOut>
        <div className="flex flex-col h-full w-full text-2xl items-center justify-center gap-4 font-bold">Please sign in above to continue.</div>
      </SignedOut>
      <SignedIn>
        <div className="flex flex-wrap gap-4">
          <Images />
        </div>
      </SignedIn>
    </main>
  );
}
