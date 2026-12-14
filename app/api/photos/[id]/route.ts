import { checkId, getDevice, handle } from "@/lib/server";
import { getStore, practice } from "@/lib/store";
import { readPracticePhoto } from "@/lib/store/memory";

type Context = { params: Promise<{ id: string }> };

/** Only practice mode serves pictures from here. Supabase serves its own. */
export async function GET(_request: Request, { params }: Context) {
  const bytes = practice ? readPracticePhoto((await params).id) : undefined;
  if (!bytes) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(bytes), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=60" } });
}

/** Report a photo. */
export const POST = (_request: Request, { params }: Context) =>
  handle(async () => getStore().reportPhoto(checkId((await params).id), await getDevice()));

export const DELETE = (_request: Request, { params }: Context) =>
  handle(async () => getStore().removePhoto(checkId((await params).id), await getDevice()));
