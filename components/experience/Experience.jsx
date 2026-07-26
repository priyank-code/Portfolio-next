import React from 'react'
import SectionTitle from '../SectionTitle'
import CardContainer from '../CardContainer'
import Image from 'next/image'
import { experience } from '@/app/myBio'

const ExpCard = ({ exp }) => {
    const isFreelance = exp.orgName.includes("Self-Employed");

    return (
        <CardContainer>
            <div className="p-7 pb-8 grid gap-4">
                <div>
                    {/* PV badge for Freelance, Image for other companies */}
                    {isFreelance ? (
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#0A0614]/5 flex items-center justify-center font-bold text-lg md:text-xl text-[#0A0614]">
                            PV
                        </div>
                    ) : (
                        <div className="md:w-24 w-22 object-cover">
                            <Image
                                className="w-full h-full object-cover"
                                width={100}
                                height={100}
                                src={exp.logo}
                                alt="experience"
                            />
                        </div>
                    )}

                    {/* Role */}
                    <div className="font-medium text-[clamp(14px,1.8vw,18px)] leading-tight text-[#0A0614] pt-2">
                        {exp.role}
                    </div>

                    {/* Org + Duration */}
                    <div className="font-medium text-[clamp(13px,1.7vw,15px)] leading-tight text-[#6A6F8E] flex items-center gap-2">
                        {exp.orgName}
                        <span className="font-light text-[clamp(10px,1.4vw,12px)] pt-0.5">|</span>
                        {exp.duration}
                    </div>
                </div>

                {/* Description */}
                <div className="grid gap-2 md:gap-3">
                    {exp.desc.map((item, i) => (
                        <div className="flex items-start gap-2" key={i}>
                            <div className="font-light text-[clamp(12px,1.6vw,14px)] leading-tight text-[#0A0614]">
                                –
                            </div>
                            <div className="font-light text-[clamp(14px,1.9vw,16px)] leading-snug text-[#0A0614]/80">
                                {item}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </CardContainer>
    )
}

const Experience = () => {
    return (
        <div className='grid gap-4 h-fit'>
            <SectionTitle title={"Working History"} />{
                experience.map((exp, i) => <ExpCard exp={exp} key={exp.orgName} />)
            }

        </div>
    )
}

export default Experience