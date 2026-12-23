import { auth } from "@/lib/auth";
import { mongoDb } from "@/lib/mongodb";

const MAX_AVATAR_BYTES = 1024 * 1024;
const IMAGE_DATA_URL_PATTERN =
  /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/]+={0,2})$/;
const USER_ID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;

type ProfileImageDocument = {
  _id: string;
  contentType: string;
  data: string;
  updatedAt: Date;
};

const profileImages =
  mongoDb.collection<ProfileImageDocument>("profileImages");

function createAvatarUrl(userId: string, version: number) {
  return `/api/profile/avatar?userId=${encodeURIComponent(userId)}&v=${version}`;
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function GET(request: Request) {
  const userId = new URL(request.url).searchParams.get("userId");

  if (!userId || !USER_ID_PATTERN.test(userId)) {
    return jsonError("Invalid user.", 400);
  }

  const image = await profileImages.findOne({ _id: userId });

  if (!image) {
    return jsonError("Avatar not found.", 404);
  }

  const bytes = Buffer.from(image.data, "base64");

  return new Response(new Uint8Array(bytes), {
    headers: {
      "cache-control": "public, max-age=31536000, immutable",
      "content-length": String(bytes.byteLength),
      "content-type": image.contentType,
      "x-content-type-options": "nosniff",
    },
  });
}

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return jsonError("You must be signed in to update your photo.", 401);
    }

    const userId = session.user.id;

    if (!USER_ID_PATTERN.test(userId)) {
      return jsonError("Invalid user.", 400);
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return jsonError("Invalid request body.", 400);
    }

    if (
      !body ||
      typeof body !== "object" ||
      !("image" in body) ||
      ((body as { image?: unknown }).image !== null &&
        typeof (body as { image?: unknown }).image !== "string")
    ) {
      return jsonError("Image must be a data URL or null.", 400);
    }

    const image = (body as { image: string | null }).image;

    if (image === null) {
      // Update the user/session first; if that fails the stored image stays
      // available for the old URL.
      await auth.api.updateUser({
        body: { image: null },
        headers: request.headers,
      });
      await profileImages.deleteOne({ _id: userId });

      return Response.json({ image: null });
    }

    const match = IMAGE_DATA_URL_PATTERN.exec(image);

    if (!match) {
      return jsonError(
        "Please upload a JPEG, PNG, WebP or GIF image.",
        400,
      );
    }

    const [, contentType, base64] = match;
    const bytes = Buffer.from(base64, "base64");

    if (bytes.byteLength === 0) {
      return jsonError("The uploaded image is empty.", 400);
    }

    if (bytes.byteLength > MAX_AVATAR_BYTES) {
      return jsonError("Image must be 1 MB or smaller.", 413);
    }

    const previousImage = await profileImages.findOne({ _id: userId });
    const normalizedBase64 = bytes.toString("base64");

    await profileImages.replaceOne(
      { _id: userId },
      {
        contentType,
        data: normalizedBase64,
        updatedAt: new Date(),
      },
      { upsert: true },
    );

    const imageUrl = createAvatarUrl(userId, Date.now());

    try {
      await auth.api.updateUser({
        body: { image: imageUrl },
        headers: request.headers,
      });
    } catch (error) {
      // Restore the previous bytes so an old avatar URL never points at the
      // failed upload, then surface the error to the client.
      if (previousImage) {
        await profileImages.replaceOne({ _id: userId }, previousImage, {
          upsert: true,
        });
      } else {
        await profileImages.deleteOne({ _id: userId });
      }

      throw error;
    }

    return Response.json({ image: imageUrl });
  } catch (error) {
    console.error("Avatar update error:", error);
    return jsonError("Could not update your profile photo.", 500);
  }
}
