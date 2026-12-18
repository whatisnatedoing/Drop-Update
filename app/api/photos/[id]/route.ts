import { currentUser, requireUser } from "@/lib/auth";
import { checkId, handle } from "@/lib/server";
import { getStore, practice } from "@/lib/store";
import { readPracticePhoto } from "@/lib/store/memory";

type Context = { params: Promise<{ id: string }> };

/** Only practice mode serves pictures from here. Supabase serves its own. */
export async function GET(_request: Request, { params }: Context) {
  if (!(await currentUser())) return new Response("Sign in to see photos", { status: 401 });
  const bytes = practice ? readPracticePhoto((await params).id) : undefined;
  if (!bytes) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(bytes), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=60" } });
}

/** Report a photo. */
export const POST = (_request: Request, { params }: Context) =>
  handle(async () => getStore().reportPhoto(checkId((await params).id), (await requireUser()).id));

export const DELETE = (_request: Request, { params }: Context) =>
  handle(async () => getStore().removePhoto(checkId((await params).id), (await requireUser()).id));
