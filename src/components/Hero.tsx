import Image from "next/image"

export default function Hero() {
    return (
        <section className="h-screen flex flex-col justify-center items-center bg-black text-white">
            <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl">
                <Image
                    src="/images/me.jpg"
                    alt="Jacob Inman"
                    width={250}
                    height={250}
                    className="rounded-full object-cover"
                    priority
                />

                <div>
                    <h1 className="text-5xl font-bold">
                        Hi, I'm Jacob Friggin Inman. I'm here to burgle your turts!
                    </h1>

                    <p className="mt-4 text-xl text-gray-300">
                        Full Stack Developer
                    </p>
                </div>
            </div>
        </section>
    )
}