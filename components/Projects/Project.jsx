import React from 'react'
import SectionTitle from '../SectionTitle'
import CardContainer from '../CardContainer'
import { projects } from '@/app/myBio'
import Link from 'next/link'
import { FiExternalLink } from 'react-icons/fi'

const ProCard = ({ pro }) => {
    return (
        <CardContainer>
            <div className="p-7 pb-8 grid gap-4">
                <div>

                    {/* Project Name */}
                    <Link 
                        href={pro.link} 
                        target="_blank" 
                        className='flex items-baseline gap-2 hover:text-[#0A0614]/90 w-fit transition-colors'
                    >
                        <div className="font-medium text-[clamp(14px,1.8vw,18px)] leading-tight text-[#0A0614]">
                            {pro.name}
                        </div>
                        <FiExternalLink className="text-[#0A0614]/80" />
                    </Link>

                    {/* About */}
                    <div className="font-normal text-[clamp(13px,1.7vw,15px)] leading-tight text-[#6A6F8E] pt-1">
                        {pro.about}
                    </div>
                    
                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                        {pro.techStack.split(",").map((tech, i) => (
                            <span 
                                key={i}
                                className="text-[clamp(12px,1.6vw,14px)] bg-[#0A0614]/10 text-[#0A0614]/80 px-2 py-1 rounded-md font-medium"
                            >
                                {tech.trim()}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Description */}
                <div className="grid gap-2 md:gap-3">
                    {pro.desc.map((item, i) => (
                        <div className="flex items-start gap-2" key={i}>
                            <div className="font-light text-[#0A0614]/80 mt-[2px]">–</div>
                            <div className="font-light text-[clamp(14px,1.9vw,16px)] text-[#0A0614]/80">
                                {item}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </CardContainer>
    )
}
const Project = () => {
    return (
        <div className='grid gap-4 h-fit'>
            <SectionTitle title={"Personal Projects"} />{
                projects.map((pro, i) => <ProCard pro={pro} key={pro.name} />)
            }

        </div>
    )
}

export default Project