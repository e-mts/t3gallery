import { getImage } from "~/server/queries";
import { Modal } from "./modal"
import FullPageImageView from "~/components/full-image-page";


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

  return (
    <Modal>
      <FullPageImageView id={idAsNumber} />
    </Modal>
  );
}
