import { db } from "~/server/db";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export const dynamic = "force-dynamic";

async function Images () {
  const images = await db.query.images.findMany({
    orderBy: (model, { desc }) => desc(model.id),
  });

  return (
    <div className="flex flex-wrap gap-4">
      {images.map((image) => (
        <div key={image.id} className="flex w-48 flex-col">
          <img src={image.url} alt={image.name}/>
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
