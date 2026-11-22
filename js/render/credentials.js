import { createElement, createSection } from "./dom.js";
import { PROJECT_TRIGGER_ATTRIBUTE } from "../constants.js";
import { renderCertificationGroup } from "./certifications.js";
import { renderEducationItem } from "./education.js";

const CERTIFICATION_GROUP_ORDER = ["AI & MCP", "Salesforce", "Security", "Additional"];

function groupCertifications(certifications) {
  return CERTIFICATION_GROUP_ORDER.map((title) => ({
    title,
    items: certifications.filter((certification) => certification.group === title),
  })).filter((group) => group.items.length > 0);
}

function renderProgramme(course, projects) {
  const project = projects.find(({ id }) => id === course.projectId);
  return createElement("article", { className: "programme" }, [
    createElement("h4", { className: "education-item__degree", text: course.name }),
    createElement("p", { text: `${course.institution} · ${course.instructor}` }),
    createElement("p", { className: "education-item__meta", text: course.period }),
    createElement("p", { className: "programme__status", text: course.status }),
    createElement("p", { text: course.curriculum }),
    project && createElement("a", {
      className: "project-card__action",
      text: `Capstone: ${project.title}`,
      attributes: { href: `#project-${project.id}`, "aria-haspopup": "dialog", [PROJECT_TRIGGER_ATTRIBUTE]: project.id },
    }),
  ]);
}

export function renderCredentials({ education, professionalEducation, projects, certifications }) {
  return createSection({ id: "credentials", title: "Credentials & Education" }, [
    createElement("h3", { className: "subheading", text: "Education" }),
    createElement("ul", { className: "education-list" }, education.map(renderEducationItem)),
    createElement("h3", { className: "subheading", text: "Professional education" }),
    renderProgramme(professionalEducation, projects),
    createElement("h3", { className: "subheading", text: "Certifications" }),
    createElement("div", { className: "certification-groups" }, groupCertifications(certifications).map(renderCertificationGroup)),
  ]);
}
