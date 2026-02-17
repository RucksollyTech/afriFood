import { Currency } from '@/utils/contants'
import { ShoppingCart, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ListTypeFour = ({data}) => {
    return (
        <div className='px-5'>
            <div className='grid grid-cols-4 gap-5 max-w-300 mx-auto '>
                {data && data.map((item)=>(
                    <Link href="/" key={item.id} className="rounded-2xl p-1 border shadow border-[#D2B5A5]">
                        <div className=' w-full flex'>
                            <Image
                                src={item.src}
                                alt={item.name}
                                className="object-cover rounded-t-xl w-full h-60"
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className='p-4 bg-white rounded-b-xl mt-1'>
                            <div className='flex'>
                                <div className='flex text-colors-400 text-sm font-semibold items-center justify-center'>
                                    <Star className='w-4' fill='#4F4346' />
                                    <span className='pl-1'>
                                        4.5
                                    </span>
                                </div>
                            </div>
                            <div className='text-colors-400 font-semibold pt-1'>
                                {item.name}
                            </div>
                            <div className='mt-auto justify-between pt-2 flex text-colors-400 text-sm font-semibold'>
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
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default ListTypeFour