import { UserError } from "@/lib/errors";
import { requireUser } from "@/lib/auth";
import { checkId, handle } from "@/lib/server";
import { getStore } from "@/lib/store";

const MAX_BYTES = 1_000_000;

export const POST = (request: Request, { params }: { params: Promise<{ id: string }> }) =>
  handle(async () => {
    const id = checkId((await params).id);
    const who = await requireUser(); // sign-in is checked before the photo is read
    if (Number(request.headers.get("content-length")) > MAX_BYTES) throw new UserError("That photo is too big.");
    const bytes = new Uint8Array(await request.arrayBuffer());
    if (bytes.length > MAX_BYTES) throw new UserError("That photo is too big.");
    // Every JPEG starts with these three bytes.
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) throw new UserError("Send a JPEG photo.");
    await getStore().addPhoto(id, who, bytes);
  });
