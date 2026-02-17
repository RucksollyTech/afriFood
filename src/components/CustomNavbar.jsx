import { Search } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const CustomNavbar = () => {
    return (
        <div className='sticky top-0 w-full bg-transparent'>
            <div className='grid grid-cols-[1fr_2fr] py-2 px-10'>
                <div className='flex '>
                    <Image 
                        src="/Icons/afrifoodosLogo.png" 
                        alt="" 
                        width="100"
                        height="100"
                        quality="100"
                        className='max-w-20'
                    />
                </div>
                <div className='flex w-full items-center '>
                    <div className='flex space-x-24 ml-auto'>
                        <Link 
                            href={"/"} 
                            className='
                                text-colors-300 
                                text-sm 
                                font-semibold
                                font-sans
                                flex
                                items-center
                                justify-center
                            '
                        >
                            Home
                        </Link>
                        <Link 
                            href={"/"} 
                            className='
                                text-colors-300 
                                text-sm 
                                font-semibold
                                font-sans
                                flex
                                items-center
                                justify-center
                            '
                        >
                            Menu
                        </Link>
                        <Link 
                            href={"/"} 
                            className='
                                text-colors-300 
                                text-sm 
                                font-semibold
                                font-sans
                                flex
                                items-center
                                justify-center
                            '
                        >
                            Contact
                        </Link>
                        <Link 
                            href={"/"} 
                            className='
                                text-colors-300 
                                text-sm 
                                font-semibold
                                font-sans
                                flex
                                items-center
                                justify-center
                            '
                        >
                            About
                        </Link>
                        <Link 
                            href={"/"} 
                            className='
                                text-colors-300 
                                text-sm 
                                font-semibold
                                font-sans
                                flex
                                items-center
                                justify-center
                            '
                        >
                            <Search className='h-7 w-7 font-light text-colors-300' />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CustomNavbar