import { Suspense } from "react";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import CTABand from "@/components/CTABand";
import Eyebrow from "@/components/Eyebrow";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import CvLink from "@/components/CvLink";

export const metadata = pageMeta({
  title: "Home",
  description:
    "Explore the portfolio of a software developer in training, featuring selected projects, practical skills, and ways to get in touch.",
  path: "/",
});

async function FeaturedProjects() {
  const projects = await getProjects();

  return (
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      {projects.slice(0, 2).map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Container className="grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-ink">
            Hello, I’m {site.name}.
          </h1>
          <p className="mt-4 text-lg font-semibold text-ink">{site.tagline}</p>
          <p className="mt-3 max-w-md text-muted">
            I am on the path to become a full-stack developer. I dive into looking for solutions to problems that may arise in everyone&apos;s daily life.
            I am someone who always checkes in on the team and makes sure that everyone is on the same page, so we can all reach our goals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects">View projects</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact me
            </ButtonLink>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/projects">View projects</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Contact me</ButtonLink>
          <CvLink />
        </div>
        <section
          aria-labelledby="stack-heading"
          className="flex aspect-square max-w-sm flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-amethyst/30 to-tint p-8 text-center"
        >
          <h2
            id="stack-heading"
            className="font-display text-2xl font-semibold text-ink"
          >
            My stack
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {["Next.js", "React", "Supabase", "TypeScript"].map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-line bg-white/80 px-4 py-2 text-sm font-semibold text-ink"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <section className="border-y border-line bg-tint">
        <Container className="py-12">
          <Eyebrow>Key achievements</Eyebrow>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <article className="rounded-lg border border-line bg-white p-5">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Learning milestone
              </h2>
              <h3 className="mt-2 text-sm font-semibold text-ink">
                A one-year programming course
              </h3>
              <p className="mt-1 text-sm text-muted">
                Building my foundation in HTML, CSS, JavaScript, Python,
                databases and React.
              </p>
            </article>
            <article className="rounded-lg border border-line bg-white p-5">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Technical project
              </h2>
              <h3 className="mt-2 text-sm font-semibold text-ink">
                Portfolio and full-stack projects
              </h3>
              <p className="mt-1 text-sm text-muted">
                Created and deployed a Next.js portfolio with Supabase data,
                authentication, protected admin tools and Row Level Security.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <Eyebrow>Selected work</Eyebrow>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-ink">
            Featured projects
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline"
          >
            All projects →
          </Link>
        </div>
        <Suspense
          fallback={<p className="mt-6 text-sm text-muted">Loading projects…</p>}
        >
          <FeaturedProjects />
        </Suspense>
      </Container>

      <CTABand
        heading="Let’s start a conversation."
        text="Any and all ideas and questions are welcome. I am open to discuss new projects, collaborations, or any inquiries you may have."
        label="Get in touch"
        href="/contact"
      />
    </>
  );
}
