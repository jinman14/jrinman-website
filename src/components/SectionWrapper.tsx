"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        }
    }
}

export default function SectionWrapper({ children }: { children: ReactNode }) {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            {children}
        </motion.div>
    )
}