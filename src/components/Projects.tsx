"use client"

import { motion } from "framer-motion"
import SectionWrapper from "./SectionWrapper"
import { projects } from "@/src/lib/projects"
import ProjectCard from "./ProjectCard"

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y:0 }
}

export default function Projects() {
    return (
        <section className="h-screen flex flex-col justify-center items-center bg-black text-white">
            <h1 className="text-5xl font-bold">
                These are projects, where I scheme to burgle your turts.
            </h1>
            <p className="mt-4 text-xl">Rope?</p>

            <SectionWrapper>
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {projects.map((project) =>
                        <motion.div
                            key={project.title}
                            variants={itemVariants}
                        >
                            <ProjectCard project={project} />
                        </motion.div>)}
                </div>
            </SectionWrapper>
        </section>
    )
}