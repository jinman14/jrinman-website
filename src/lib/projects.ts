export type Project = {
    title: string
    description: string
    tech: string[]
    github?: string
    demo?: string
}

export const projects: Project[] = [
    {
        title: "DnDweller",
        description: "Make charaacturz",
        tech: ["React", "Bongo bongo bongo I dont wanna leave the Congo oh no no no no no~"],
        //github: ""
    },
    {
        title: "Personal Poopfolio",
        description: "pooping",
        tech: ["Toilet", "Paper", "Water"]
    }
]