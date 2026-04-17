export type skillcategory = {
    title: string,
    items: string[]
}

export const skill: skillcategory[] = [
    {
        title: "Language",
        items: ["JavaScript", "TypeScript",]
    },
      {
    title: "Frontend",
    items: ["React.js", "Next.js","React Native", "Tailwind CSS", "CSS"],
  },
//   {
//     title: "Ai-tools",
//     items: ["Claude", "Express.js", "MongoDB", "GraphQL"],
//   },
//   {
//     title: "Mobile",
//     items: ["Flutter", "React Native"],
//   },
{
  title: "Tools",
  items: ["Git", "Figma", "GitHub Copilot", "OpenAI API", "openRouter"],
},


]