import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Slide } from "../../animation/Slide";
import { BiLinkExternal, BiLogoGithub, BiRightArrowAlt } from "react-icons/bi";
import { getAllPosts, getAllProjects, getProjectBySlug } from "@/lib/content";
import { MDXContent } from "@/lib/content/mdx";
import { siteConfig } from "@/config/site";

type Props = {
  params: Promise<{
    project: string;
  }>;
};

const fallbackImage =
  "/images/projects/hono-commerce-cover-placeholder.webp";

export const dynamicParams = false;

export function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    project: project.slug,
  }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const project = getProjectBySlug(params.project);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const coverUrl = project.coverImage?.image || fallbackImage;

  return {
    title: `${project.name} | ${siteConfig.name}`,
    metadataBase: new URL(`${siteConfig.siteUrl}/projects/${project.slug}`),
    description: project.tagline,
    openGraph: {
      images: coverUrl,
      url: `${siteConfig.siteUrl}/projects/${project.slug}`,
      title: project.name,
      description: project.tagline,
    },
  };
}

export default async function Project(props: Props) {
  const params = await props.params;
  const project = getProjectBySlug(params.project);

  if (!project) {
    notFound();
  }

  const allPosts = getAllPosts();
  const relatedPosts = (project.relatedPosts ?? [])
    .map((slug) => allPosts.find((post) => post.slug === slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  return (
    <main className="max-w-6xl mx-auto lg:px-16 px-8">
      <Slide>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start justify-between flex-wrap mb-4">
            <h1 className="font-incognito font-black tracking-tight sm:text-5xl text-3xl mb-4 max-w-md">
              {project.name}
            </h1>

            <div className="flex items-center gap-x-2">
              <a
                href={project.projectUrl || undefined}
                rel="noreferrer noopener"
                target="_blank"
                className={`flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg dark:text-white text-zinc-700 border border-transparent rounded-md px-4 py-2 duration-200 ${
                  !project.projectUrl
                    ? "cursor-not-allowed opacity-80"
                    : "cursor-pointer hover:dark:border-zinc-700 hover:border-zinc-200"
                }`}
              >
                <BiLinkExternal aria-hidden="true" />
                {project.projectUrl ? "Live URL" : "Coming Soon"}
              </a>

              <a
                href={project.repository || undefined}
                rel="noreferrer noopener"
                target="_blank"
                className={`flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg dark:text-white text-zinc-700 border border-transparent rounded-md px-4 py-2 duration-200 ${
                  !project.repository
                    ? "cursor-not-allowed opacity-80"
                    : "cursor-pointer hover:dark:border-zinc-700 hover:border-zinc-200"
                }`}
              >
                <BiLogoGithub aria-hidden="true" />
                {project.repository ? "GitHub" : "No Repo"}
              </a>
            </div>
          </div>

          <div className="relative w-full h-40 pt-[52.5%]">
            <Image
              className="rounded-xl border dark:border-zinc-800 border-zinc-100 object-cover"
              fill
              src={project.coverImage?.image ?? fallbackImage}
              alt={project.coverImage?.alt ?? project.name}
              quality={100}
              priority
            />
          </div>

          <div className="mt-8 dark:text-zinc-400 text-zinc-600 leading-relaxed">
            {project.content ? (
              <MDXContent source={project.content} />
            ) : null}
          </div>

          {relatedPosts.length > 0 ? (
            <section className="mt-14 pt-10 border-t dark:border-zinc-800 border-zinc-200">
              <div className="mb-6">
                <h2 className="font-incognito text-2xl sm:text-3xl font-bold tracking-tight dark:text-zinc-100 text-zinc-900">
                  Architecture Deep-Dives
                </h2>
                <p className="mt-1 text-sm dark:text-zinc-400 text-zinc-600">
                  Engineering articles documenting the patterns and production code behind {project.name}.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 grid-cols-1 gap-5">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col gap-3 rounded-xl border dark:border-zinc-800 border-zinc-200 dark:bg-zinc-900/40 bg-zinc-50/60 p-4 transition-colors hover:dark:border-zinc-700 hover:border-zinc-300"
                  >
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden border dark:border-zinc-800 border-zinc-200">
                      <Image
                        src={post.coverImage?.image ?? "/images/blog/tenant-isolation-placeholder.webp"}
                        alt={post.coverImage?.alt ?? post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 380px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-incognito text-lg font-bold tracking-tight dark:text-zinc-100 text-zinc-900 group-hover:text-tertiary-color dark:group-hover:text-primary-color transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm dark:text-zinc-400 text-zinc-600 line-clamp-2">
                      {post.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium dark:text-primary-color text-tertiary-color">
                      Read article
                      <BiRightArrowAlt className="text-base" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </Slide>
    </main>
  );
}
