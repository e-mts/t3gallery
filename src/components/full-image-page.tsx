import { clerkClient } from "@clerk/nextjs/server";
import { deleteImage, getImage, extractFileKey } from "~/server/queries";
import { Button } from "~/components/ui/button";

export default async function PhotoModal(props: { id: number }) {
  const idAsNumber = Number(props.id);

  if (Number.isNaN(idAsNumber)) throw new Error("Invalid image ID");

  const image = await getImage(idAsNumber);

  const fileKey = [extractFileKey(image.url)];

  const uploaderInfo = await (await clerkClient()).users.getUser(image.userId);

  return (
    <div className="flex h-full w-screen min-w-0 items-center justify-center text-white">
      <div className="flex h-full flex-shrink flex-grow items-center justify-center">
        <img
          src={image.url}
          className="max-h-full max-w-full object-contain"
          alt={image.name}
        />
      </div>

      <div className="flex h-full w-56 flex-shrink-0 flex-col border-l">
        <div className="border-b p-2 text-center text-xl">{image.name}</div>
        <div className="p-2">
          <span>Uploaded By: </span>
          <span>{uploaderInfo.fullName}</span>
        </div>
        <div className="p-2">
          <span>Created On: </span>
          <span>{new Date(image.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="p-2">
          <form
            action={async () => {
              "use server";
              await deleteImage(idAsNumber, fileKey);
            }}
          >
            <Button
              type="submit"
              variant="destructive"
              className="cursor-pointer"
            >
              Delete
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
