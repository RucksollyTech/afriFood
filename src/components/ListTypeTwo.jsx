import { ArrowLeft, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ListTypeTwo = ({data}) => {
    return (
        <div className=' max-w-300 mx-auto relative'>
            <div className='flex gap-5 relative overflow-auto w-full hide-scrollbar'>
                {data && data.map((item)=>(
                    <Link href="/" key={item.id} 
                        className="
                            relative w-full 
                            rounded-2xl group 
                            overflow-hidden 
                            aspect-square
                            min-w-37.5
                        "
                    >
                        <Image
                            src={item.src}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className='p-3 transition flex items-center justify-center rounded-b-2xl absolute top-0 bottom-0 w-full bg-[#242223]/40 group-hover:bg-[#242223]/70'>
                            <div>
                                <div className='text-center text-[#DEAB99] font-semibold text-sm '>
                                    {item.name}
                                </div>
                                <div className="flex items-center justify-center pt-3">
                                    <span className='w-10 transition-all duration-100 group-hover:w-16 h-0.5 bg-[#DEAB99] '></span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            <div className='absolute top-0 flex justify-center items-center h-full -right-6'>
                <button className='w-12.5 h-12.5 z-10 flex items-center justify-center rounded-full shadow-xl bg-white '>
                    <ArrowRight className='h-7 w-7 text-colors-300 font-thin'/>
                </button>
            </div>
            <div className='absolute top-0 flex justify-center items-center h-full -left-6'>
                <button className='w-12.5 h-12.5 z-10 flex items-center justify-center rounded-full shadow-xl bg-white '>
                    <ArrowLeft className='h-7 w-7 text-colors-300 font-thin'/>
                </button>
            </div>
        </div>
    )
}

export default ListTypeTwo