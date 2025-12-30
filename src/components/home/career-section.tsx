/* eslint-disable */
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { BriefcaseIcon, GraduationCapIcon } from 'lucide-react'

const EXPERIENCE = [
    {
        company: 'NextPage Technologies Pvt. Ltd',
        role: 'Junior Developer',
        duration: 'Feb 2024 – Present',
        description: [
            'Developed and maintained scalable web applications using React, Node.js, and MongoDB.',
            'Collaborated with cross-functional teams to optimize performance and enhance security.',
            'Implemented REST APIs and improved loading times through optimized queries.',
            'Integrated Socket.io for real-time updates in analytics modules.',
            'Leveraged Cursor IDE and AI-assisted tools to accelerate development and debugging.'
        ]
    }
]

const EDUCATION = [
    {
        school: 'Sree Dattha Group of Institutions',
        degree: 'Bachelor of Technology – Mechanical Engineering',
        duration: '2018 – 2021',
        grade: 'CGPA: 6.64'
    },
    {
        school: 'Govt. Polytechnic-Yadagirigutta',
        degree: 'Diploma – Mechanical Engineering',
        duration: '2015 – 2018',
        grade: 'Percentage: 66.96%'
    }
]

const CareerSection = () => {
    return (
        <section className="py-12 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Experience */}
                <div className="space-y-8">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <BriefcaseIcon className="size-6 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold">Experience</h2>
                    </div>

                    <div className="relative border-l border-border ml-4 pl-8 space-y-12">
                        {EXPERIENCE.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative"
                            >
                                <div className="absolute -left-[41px] top-1 size-4 rounded-full border-4 border-background bg-primary" />
                                <div className="space-y-2">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                        <h3 className="font-bold text-lg">{exp.role}</h3>
                                        <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                            {exp.duration}
                                        </span>
                                    </div>
                                    <p className="text-primary font-medium">{exp.company}</p>
                                    <ul className="list-disc list-outside ml-4 text-muted-foreground text-sm space-y-2">
                                        {exp.description.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div className="space-y-8">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <GraduationCapIcon className="size-6 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold">Education</h2>
                    </div>

                    <div className="relative border-l border-border ml-4 pl-8 space-y-12">
                        {EDUCATION.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative"
                            >
                                <div className="absolute -left-[41px] top-1 size-4 rounded-full border-4 border-background bg-primary" />
                                <div className="space-y-2">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                        <h3 className="font-bold text-lg">{edu.school}</h3>
                                        <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                            {edu.duration}
                                        </span>
                                    </div>
                                    <p className="text-primary font-medium">{edu.degree}</p>
                                    <p className="text-muted-foreground text-sm italic">{edu.grade}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CareerSection
