import Link from "next/link";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

const mockUrls = [
  "https://95xlxif7ay.ufs.sh/f/URF19EHjlNuVeshPnVg0al7dh28SwkHyg59X3CxYPLq4uNm0",
  "https://95xlxif7ay.ufs.sh/f/URF19EHjlNuVCMmpmDd8CD4xYzGNnlhKMoQ7Ur3V1H2Zajmk",
  "https://95xlxif7ay.ufs.sh/f/URF19EHjlNuVXDzXlGxCWLUn8xpQsJXfAkYma9P4Oc2lStFT",
  "https://95xlxif7ay.ufs.sh/f/URF19EHjlNuVYWfCsFUaMu0CNgrXmtsk9x5qUSGpcZ1236QK"
];

const mockImages = mockUrls.map((url, index) => ({
  id: index + 1,
  url,
}));

export default async function HomePage() {

  const posts = await db.query.posts.findMany();

  console.log(posts);

  return (
    <main className="">
      <div className="flex flex-wrap gap-4">
        {posts.map((post) => (
          <div key={post.id}>{post.name}</div>
          ))}
        {[...mockImages, ...mockImages, ...mockImages].map((image, index) => (
          <div key={image.id + "-" + index} className="w-48">
            <img src={image.url}/>
          </div>
        ))}
      </div>
      Hello, Work in Progress!
    </main>
  );
}
