import { Facebook, Instagram, Mail, Twitter, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
    const date= new Date()
    const year = date.getFullYear()
    return (
        <div className='bg-[#1E1E1E] pt-10'>
            <div className='
                grid grid-cols-3 
                max-w-250 mx-auto 
                pb-10
            '>
                <div>
                    <Link href={"/"}>
                        <Image 
                            src="/Icons/afrifoodosLogo.png" 
                            alt="" 
                            width="100"
                            height="100"
                            quality="100"
                            className='max-w-100'
                        />
                    </Link>
                    <div className="pt-10">
                        <Link href={"/"} className='text-colors-100 font-semibold hover:text-colors-500'>
                            About us
                        </Link>
                        <div className='pt-3 group text-colors-100 items-center font-semibold flex'>
                            <Mail className='text-colors-100 w-5 mr-2 group-hover:text-colors-500'/>
                            <a href="mailto:afriFoodos@contact.com" className='group-hover:text-colors-500'>
                                AfriFoodos@contact.com
                            </a>
                        </div>
                        <div className='flex gap-2 mt-5'>
                            <a href="/">
                                <Instagram className='text-colors-100 hover:text-colors-500'  />
                            </a>
                            <a href="/">
                                <Facebook className='text-colors-100 hover:text-colors-500'  />
                            </a>
                        </div>
                    </div>
                </div>
                <div>
                    <div className='pb-10 text-colors-300 text-xl font-semibold'>
                        Actions
                    </div>
                    <div className='flex flex-col gap-3'>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            Make an order
                        </Link>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            Light meals
                        </Link>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            Book us for event
                        </Link>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            Make custom request
                        </Link>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            View orders of the day
                        </Link>
                    </div>
                </div>
                <div>
                    <div className='pb-10 text-colors-300 text-xl font-semibold'>
                        More
                    </div>
                    <div className='flex flex-col gap-3'>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            Zobo
                        </Link>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            Tiger nut drink
                        </Link>
                        <Link href={"/"} className='text-[#DEAB99] hover:text-colors-500'>
                            Spicy pomo
                        </Link>
                    </div>
                </div>
            </div>
            <div className="border-t-2 text-center font-semibold text-colors-300 max-w-250 mx-auto border-colors-300 w-full py-3">
                © {year} afrifoodos.com
            </div>
        </div>
    )
}

export default Footer