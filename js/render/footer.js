import { createElement, createExternalLink } from "./dom.js";

export function renderFooter(name, links) {
  return createElement("div", { className: "site-footer__content" }, [
    createElement("p", {
      className: "site-footer__text",
      text: `© ${new Date().getFullYear()} ${name}`,
    }),
    createElement("ul", { className: "site-footer__links" }, [
      createElement("li", {}, [createExternalLink("LinkedIn", links.linkedin)]),
      createElement("li", {}, [createExternalLink("GitHub", links.github)]),
      links.email &&
        createElement("li", {}, [createElement("a", { text: "Email", attributes: { href: links.email } })]),
      createElement("li", {}, [
        createElement("a", { text: "Résumé", attributes: { href: links.resume, download: "" } }),
      ]),
    ]),
  ]);
}
