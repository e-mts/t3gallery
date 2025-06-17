import Link from "next/link";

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

export default function HomePage() {
  return (
    <main className="">
      <div className="flex flex-wrap gap-4">
        {mockImages.map((image) => (
          <div key={image.id} className="w-48">
            <img src={image.url}/>
          </div>
        ))}
      </div>
      Hello, Work in Progress!
    </main>
  );
}
