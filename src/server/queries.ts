import "server-only";
import { db } from "./db";
import { auth } from "@clerk/nextjs/server";
import { and } from "drizzle-orm/sql/expressions/conditions";
import { images } from "./db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { utapi } from "./uploadthing";
import analyticsServerClient from "./analytics";

export async function getMyImages() {
  const user = await auth();

  if (!user.userId) {
    throw new Error("Unauthorized");
  }

  const images = await db.query.images.findMany({
    where: (model, { eq }) => eq(model.userId, user.userId),
    orderBy: (model, { desc }) => desc(model.id),
  });
  return images;
}

export async function getImage(id: number) {
  const user = await auth();

  if (!user.userId) {
    throw new Error("Unauthorized");
  }

  const image = await db.query.images.findFirst({
    where: (model, { eq }) => eq(model.id, id),
  });

  if (!image) {
    throw new Error("Image not found");
  }

  if (image.userId !== user.userId) {
    throw new Error("Unauthorized");
  }

  return image;
}

export function extractFileKey(url: string): string {
  const parts = new URL(url).pathname.split("/");
  const key = parts[parts.length - 1];
  if (!key) throw new Error("Invalid file URL: missing file key");
  return key;
}

export async function deleteImage(id: number, fileKey: string[]) {
  const user = await auth();

  if (!user.userId) {
    throw new Error("Unauthorized");
  }

  await db
    .delete(images)
    .where(and(eq(images.id, id), eq(images.userId, user.userId)));

  await utapi.deleteFiles(fileKey);

  analyticsServerClient.capture({
    distinctId: user.userId,
    event: "delete_image",
    properties: {
      imageId: id,
    },
  });

  redirect("../../");
}
