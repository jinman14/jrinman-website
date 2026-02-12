import SectionWrapper from "./SectionWrapper"
import SkillCard from "./SkillCard"
import { skills } from "@/src/lib/skills"

export default function Skills() {
    return (
        <section className="h-screen flex flex-col justify-center items-center bg-black text-white">
            <SectionWrapper>
                <h1 className="text-5xl font-bold">Karate and clarinet.</h1>
                <p className="mt-4 text-xl">Oh, and drawing with chalk. Specifically chalk.</p>

                <div className="w-full max-w-3xl mx-auto">
                    <h2 className="text-5xl font-bold mb-12 text-center">
                        Skills
                    </h2>

                    <div className="space-y-6">
                        {skills.map((skill) => (
                            <SkillCard
                                key={skill.name}
                                name={skill.name}
                                level={skill.level}
                            />
                        ))}
                    </div>

                </div>
            </SectionWrapper>
        </section>
    )
}