import { Currency } from '@/utils/contants'
import { ArrowLeft, ArrowRight, LucideShoppingCart, ShoppingCart, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ListTypeThree = ({data}) => {
    return (
        <div className=' max-w-300 mx-auto relative'>
            <div className='flex gap-5 relative overflow-x-auto w-full hide-scrollbar'>
                {data && data.map((item)=>(
                    <Link href="/" key={item.id} 
                        className="
                            relative w-full 
                            rounded-2xl group 
                            overflow-hidden 
                            min-w-62.5
                            justify-center 
                            shadow
                            bg-[#D2B5A5]
                            p-2.5
                            flex flex-col
                        "
                    >
                        <div className='flex'>
                            <div className='bg-[#E1D2CB] rounded p-1'>
                                <Star className='text-colors-100 w-5 h-5' />
                                <span className='text-colors-300 text-sm items-center'>
                                    4.5
                                </span>
                            </div>
                        </div>
                        <div className='flex flex-col items-center justify-center'>
                            <Image
                                src={item.src}
                                alt={item.name}
                                className="object-center max-w-12.5 w-full"
                                height={100}
                                width={100}
                            />
                            <span className='text-sm font-semibold text-colors-400'>
                                {item.name}
                            </span>
                        </div>
                        <div className='mt-auto justify-between px-2 pt-5 flex text-colors-400 text-sm font-semibold'>
                            <div className='flex items-center justify-center'>
                                <div>
                                    <span>
                                    {Currency}
                                </span>
                                <span>
                                    200
                                </span>
                                </div>
                                {/* <ShoppingCart className='text-colors-400 w-5 pl-1 ' fill='#4F4346' strokeWidth={3} /> */}
                                <button>
                                    <ShoppingCart className='text-colors-400 w-5 pl-1 ' strokeWidth={3} />
                                </button>
                            </div>
                            <div>
                                <button className='cursor-pointer text-xs text-[#DCCFCE] rounded-3xl font-semibold px-4 py-1.5 bg-[#776560]'>
                                    Order now
                                </button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            
        </div>
    )
}

export default ListTypeThree