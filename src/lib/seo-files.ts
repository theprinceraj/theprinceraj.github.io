// Bodies of the build-time text routes: /rss.xml, /llms.txt and /llms.full.txt.
import { blogs, testimonials, siteOrigin, contactLinks, email, keywords } from "@/content/site-content";
import {
    llmsSummary,
    llmsIntro,
    llmsAbout,
    llmsExpertise,
    llmsPatent,
    llmsProfessionalWork,
    llmsProfessionalStack,
    llmsFreelanceWork,
    llmsEarlierWork,
    llmsPractice,
} from "@/content/llms-content";
import { projects, type Project } from "@/content/projects";
import { experience, freelanceOrigin, services } from "@/content/home-content";

function escapeXml(unsafe: string) {
    return unsafe.replace(/[<>&'"]/g, (character) => {
        switch (character) {
            case "<":
                return "&lt;";
            case ">":
                return "&gt;";
            case "&":
                return "&amp;";
            case "'":
                return "&apos;";
            case '"':
                return "&quot;";
            default:
                return character;
        }
    });
}

export function buildRss() {
    const items = blogs
        .map(
            (blog) =>
                `  <item>\n    <title>${escapeXml(blog.title)}</title>\n    <link>${blog.link}</link>\n    <description>${escapeXml(blog.description)}</description>\n    <pubDate>${new Date(blog.date).toUTCString()}</pubDate>\n  </item>`,
        )
        .join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n  <title>Prince Raj - Blogs</title>\n  <link>${siteOrigin}/blogs</link>\n  <description>Thoughts on web dev and engineering.</description>\n${items}\n</channel>\n</rss>`;
}

function linkLine(name: string, summary: string, url?: string) {
    return url ? `- [${name}](${url}): ${summary}` : `- ${name}: ${summary}`;
}

function projectSection(project: Project) {
    return [
        `### ${project.name} (${project.year})`,
        project.summary,
        "",
        ...(project.url ? [`- Website: ${project.url}`] : []),
        ...(project.repo ? [`- Source: ${project.repo}`] : []),
        ...project.details.map((detail) => `- ${detail}`),
        `- Stack: ${project.stack.join(", ")}`,
        "",
    ];
}

const products = projects.filter((project) => project.kind === "product");
const otherProjects = projects.filter((project) => project.kind === "project");

const experienceLines = experience.map(({ title, dates, body }) => `- ${title} (${dates})${body ? `: ${body}` : ""}`);
const serviceLines = services.map(({ name, body }) => `- ${name}: ${body}`);

const contactLines = [`- [Email](mailto:${email})`, ...contactLinks.map((link) => `- [${link.title}](${link.href})`)];

export function buildLlmsTxt() {
    return [
        "# Prince Raj",
        "",
        `> ${llmsSummary}`,
        "",
        ...llmsIntro,
        "",
        "## Pages",
        `- [Home](${siteOrigin}/): Portfolio with featured projects, testimonials and contact details`,
        `- [Freelance](${freelanceOrigin}/): Services, work and testimonials for clients who want to hire him`,
        `- [Blogs](${siteOrigin}/blogs): Index of his engineering blog posts`,
        `- [Full profile](${siteOrigin}/llms.full.txt): Long version of this file with project details, professional work and testimonials`,
        "",
        "## Products",
        ...products.map((project) => linkLine(project.name, project.summary, project.url ?? project.repo)),
        "",
        "## Projects",
        ...otherProjects.map((project) => linkLine(project.name, project.summary, project.url ?? project.repo)),
        "",
        "## Experience",
        ...experienceLines,
        "",
        "## Freelance services",
        ...serviceLines,
        "",
        "## Professional work",
        ...llmsProfessionalWork.map((work) => `- ${work.title}: ${work.summary}`),
        "",
        "## Patent",
        linkLine(llmsPatent.title, llmsPatent.summary, llmsPatent.url),
        "",
        "## Writing",
        ...blogs.map((blog) => linkLine(blog.title, blog.description, blog.link)),
        "",
        "## Contact",
        ...contactLines,
        "",
        "## Optional",
        ...llmsEarlierWork.map((item) => `- ${item}`),
        `- ${llmsPractice}`,
        "",
    ].join("\n");
}

export function buildLlmsFullTxt() {
    return [
        "# Prince Raj: Full Profile",
        "",
        `> ${llmsSummary}`,
        "",
        "## About",
        llmsAbout.join("\n\n"),
        "",
        "## Expertise",
        ...llmsExpertise.map((item) => `- ${item}`),
        "",
        "## Products",
        "",
        ...products.flatMap(projectSection),
        "## Projects",
        "",
        ...otherProjects.flatMap(projectSection),
        "## Experience",
        ...experienceLines,
        "",
        "## Freelance services",
        ...serviceLines,
        "",
        "## Professional work",
        "Client names and product specifics are confidential, so this section describes the type of work only.",
        "",
        ...llmsProfessionalWork.flatMap((work) => [
            `### ${work.title}`,
            work.summary,
            "",
            ...work.details.map((detail) => `- ${detail}`),
            "",
        ]),
        `Common stack: ${llmsProfessionalStack.join(", ")}.`,
        "",
        "## Freelance and collaborative work",
        ...llmsFreelanceWork.map((item) => `- ${item}`),
        "",
        "## Earlier work",
        ...llmsEarlierWork.map((item) => `- ${item}`),
        "",
        "## Patent",
        `### ${llmsPatent.title}`,
        llmsPatent.summary,
        "",
        `- Document: ${llmsPatent.url}`,
        ...llmsPatent.details.map((detail) => `- ${detail}`),
        "",
        "## Data structures and algorithms",
        llmsPractice,
        "",
        "## Writing",
        "",
        ...blogs.flatMap((blog) => [
            `### ${blog.title}`,
            `- Published: ${blog.date}`,
            `- Topic: ${blog.niche}`,
            `- Link: ${blog.link}`,
            `- Summary: ${blog.description}`,
            "",
        ]),
        "## Testimonials",
        "",
        ...testimonials.flatMap((testimonial) => [
            `### ${[testimonial.name, testimonial.position].filter(Boolean).join(", ")}`,
            testimonial.text,
            "",
        ]),
        "## Contact",
        ...contactLines,
        "",
        "## Keywords",
        keywords.join(", "),
        "",
    ].join("\n");
}
