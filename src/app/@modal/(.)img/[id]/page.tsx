import { getImage } from "~/server/queries";
import { Modal } from "./modal"


export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const photoId = (await params).id;
  const idAsNumber = Number(photoId);

  if (isNaN(idAsNumber)) {
    throw new Error("Invalid image ID");
  }

  const image = await getImage(idAsNumber);

  return (
    <Modal>
      <div>
        <img src={image.url} className="w-96"/>
      </div>
    </Modal>
  );
}
