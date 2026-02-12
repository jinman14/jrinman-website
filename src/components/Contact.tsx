import SectionWrapper from "./SectionWrapper"

export default function Contact() {
    return (
        <section className="h-screen flex flex-col justify-center items-center bg-black text-white">
            <SectionWrapper>
                <h1 className="text-5xl font-bold">Call me, Beep me.</h1>
                <p className="mt-4 text-xl">If you wanna reach me.</p>
            </SectionWrapper>
        </section>
    )
}