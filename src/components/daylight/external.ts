/** Opens other sites and PDFs in a new tab. */
export const external = (href: string) =>
    /^https?:|\.pdf$/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
