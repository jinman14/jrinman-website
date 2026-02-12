import { Project } from "@/lib/projects"

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-2xl font-semibold">{project.title}</h3>
            <p className="mt-3 text-gray-600">{project.description}</p>

            <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((tech) => (
                    <span
                        key={tech}
                        className="text-sm bg-gray-200 px-3 py-1 rounded-full"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            <div className="flex gap-4 mt-6">
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        className="text-blue-600 hover:underline"
                    >
                        GitHub
                    </a>
                )}

                {project.demo && (
                    <a
                        href={project.demo}
                        target="_blank"
                        className="text-blue-600 hover:underline"
                    >
                        Live Demo
                    </a>
                )}
            </div>
        </div>
    )
}