import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { PageTitle } from "@/components/PageTitle";
import { PostList } from "@/components/PostList";
import { pageMetadata } from "@/lib/metadata";
import { postsWithTag, resolveTag, tagPath, tagSlugs, tags } from "@/lib/posts";

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return tags.flatMap((tag) => [{ tag: tagSlugs[tag] }, { tag }]);
}

function decodedTag(raw: string) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = resolveTag((await params).tag);
  if (!tag) return {};
  return pageMetadata({ title: tag, path: tagPath(tag) });
}

export default async function Page({ params }: Props) {
  const raw = decodedTag((await params).tag);
  const tag = resolveTag(raw);
  if (!tag) notFound();
  if (raw !== tagSlugs[tag]) permanentRedirect(tagPath(tag));

  return (
    <section className="entry">
      <PageTitle main={tag} />
      <PostList posts={postsWithTag(tag)} />
    </section>
  );
}
