import Image from "next/image";
import Link from "next/link";
import EmptyState from "../shared/EmptyState";
import { BiSolidTime } from "react-icons/bi";
import { formatDate } from "../../utils/date";
import { HiCalendar } from "react-icons/hi";
import { getAllPosts } from "@/lib/content";

const fallbackImage =
  "/images/blog/tenant-isolation-placeholder.webp";

export default function Posts() {
  const posts = getAllPosts();

  return (
    <section>
      {posts.length > 0 ? (
        <div className="flex flex-col gap-6 md:gap-8 mb-20">
          {posts.map((post, index) => (
            <article key={post._id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 rounded-2xl border dark:border-zinc-800/80 border-zinc-200/90 dark:bg-zinc-900/30 bg-zinc-50/50 p-4 sm:p-5 md:p-6 transition-all duration-300 hover:dark:border-zinc-700 hover:border-zinc-300 hover:dark:bg-zinc-900/60 hover:bg-zinc-100/60 shadow-sm"
              >
                <div className="relative w-full md:w-[320px] lg:w-[380px] shrink-0 aspect-video rounded-xl overflow-hidden border dark:border-zinc-800 border-zinc-200 dark:bg-zinc-950 bg-zinc-100">
                  <Image
                    src={post.coverImage?.image || fallbackImage}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    alt={post.coverImage?.alt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    priority={index < 2}
                  />
                </div>
                <div className="flex flex-col justify-between flex-1 min-w-0 py-1">
                  <div>
                    <h2 className="font-incognito text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-tertiary-color dark:group-hover:text-primary-color transition-colors mb-3">
                      {post.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed dark:text-zinc-400 text-zinc-600 line-clamp-3">
                      {post.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm dark:text-zinc-400 text-zinc-500">
                      <div className="flex items-center gap-x-2">
                        <HiCalendar />
                        <time dateTime={post.date || post._createdAt}>
                          {formatDate(post.date || post._createdAt || "")}
                        </time>
                      </div>
                      <div className="flex items-center gap-x-2">
                        <BiSolidTime />
                        <div>{post.readingTime || "3 min read"}</div>
                      </div>
                    </div>
                    {post.tags && post.tags.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-xs font-mono font-medium rounded-md dark:bg-zinc-800/80 bg-zinc-200/60 dark:text-zinc-300 text-zinc-700 border dark:border-zinc-700/50 border-zinc-300/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState value="Blog Post" />
      )}
    </section>
  );
}
