import { SignedIn, SignedOut } from "@clerk/nextjs";
import { getMyImages } from "~/server/queries";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function Images() {
  const images = await getMyImages();

  return (
    <div className="flex flex-wrap justify-center gap-4 p-4">
      {images.map((image) => (
        <div key={image.id} className="flex flex-col items-center">
          <Link href={`/img/${image.id}`}>
            <div className="flex flex-col items-center">
              <Image
                src={image.url}
                width={192}
                height={108}
                alt={image.name}
                style={{
                  width: "192px",
                  height: "108px",
                  objectFit: "contain",
                }}
              />
              <div className="mt-2 text-center">{image.name}</div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default async function HomePage() {
  return (
    <main className="h-full">
      <SignedOut>
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-2xl font-bold">
          Please sign in above to continue.
        </div>
      </SignedOut>
      <SignedIn>
        <Images />
      </SignedIn>
    </main>
  );
}
