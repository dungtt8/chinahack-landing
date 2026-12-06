import { revalidateTag, revalidatePath } from 'next/cache';
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const secret = request.headers.get('x-webhook-secret');

  if (secret !== process.env.WORDPRESS_WEBHOOK_SECRET) {
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    // Tolerate empty / non-JSON bodies (e.g. the plugin's "Send Test Request"):
    // fall back to a full revalidation instead of failing with a 500.
    let body: { id?: number | string; type?: string; lang?: string } = {};
    try {
      const parsed = JSON.parse(await request.text());
      if (parsed && typeof parsed === 'object') body = parsed;
    } catch {
      // keep empty body
    }
    const { id, lang } = body;

    // Shared tag used by virtually every WordPress fetch (mentors, why-choose
    // items, universities, success stories, categories, tags, authors, etc.)
    revalidateTag('wordpress', 'max');

    // Determine which locales to revalidate
    const locales = lang ? [lang] : ['en', 'vi', 'zh'];

    // Revalidate cache tags for each locale
    locales.forEach(locale => {
      revalidateTag(`posts-${locale}`, 'max');
      revalidateTag(`pages-${locale}`, 'max');

      if (id) {
        revalidateTag(`post-${id}-${locale}`, 'max');
        revalidateTag(`page-${id}-${locale}`, 'max');
      }
    });

    // Full layout revalidation
    revalidatePath('/', 'layout');

    return Response.json({
      revalidated: true,
      timestamp: new Date().toISOString(),
      locales,
    });
  } catch (error) {
    console.error('Revalidation error:', error);
    return Response.json(
      {
        message: 'Revalidation failed',
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
