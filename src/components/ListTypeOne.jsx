import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ListTypeOne = ({data}) => {
    return (
        <div className='px-5'>
            <div className='grid grid-cols-3 gap-8 max-w-300 mx-auto '>
                {data && data.map((item)=>(
                    <Link href="/" key={item.id} className="relative rounded-2xl group overflow-hidden aspect-square">
                        <Image
                            src={item.src}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className='px-3 transition rounded-b-2xl py-10 absolute bottom-0 w-full bg-[#242223]/60 group-hover:bg-[#242223]'>
                            <div className='text-center text-[#DEAB99] font-semibold '>
                                {item.name}
                            </div>
                            <div className="flex items-center justify-center pt-3">
                                <span className='w-10 transition-all duration-300 group-hover:w-16 h-0.5 bg-[#DEAB99] '></span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default ListTypeOne