import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";

import { env } from "@/lib/env";

/**
 * Вебхук ре-валидации ISR. CMS (Laravel) дёргает его при публикации/правке,
 * чтобы Next пере-сгенерировал затронутые страницы по тегам/путям.
 *
 *   POST /api/revalidate
 *   header: x-revalidate-secret: <REVALIDATE_SECRET>
 *   body:   { "tags": ["news"], "paths": ["/tj/news"] }
 */
export async function POST(request: NextRequest) {
  const secret =
    request.headers.get("x-revalidate-secret") ?? request.nextUrl.searchParams.get("secret");

  if (!env.revalidateSecret || secret !== env.revalidateSecret) {
    return NextResponse.json({ ok: false, message: "Invalid secret" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    tag?: string;
    tags?: string[];
    path?: string;
    paths?: string[];
  };

  const tags = body.tags ?? (body.tag ? [body.tag] : []);
  const paths = body.paths ?? (body.path ? [body.path] : []);

  for (const t of tags) revalidateTag(t);
  for (const p of paths) revalidatePath(p);

  return NextResponse.json({ ok: true, revalidated: { tags, paths } });
}
