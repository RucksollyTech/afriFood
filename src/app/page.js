import Image from "next/image";
import { Roboto_Flex } from "next/font/google";
import Link from "next/link";
import CustomTitile from "@/components/CustomTitile";
import ListTypeOne from "@/components/ListTypeOne";
import ListTypeTwo from "@/components/ListTypeTwo";
import ListTypeThree from "@/components/ListTypeThree";
import { ArrowRight } from "lucide-react";
import ListTypeFour from "@/components/ListTypeFour";
import CustomForm from "@/components/CustomForm";
import Footer from "@/components/Footer";

export const roboto = Roboto_Flex({
  subsets: ["latin"],
});
export default function Home() {
    const data = [
        {
            src:"/Images/egusi.jpg",
            name:"Egusi Soup",
            price: "$30",
            id:1,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:2,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:3,
        }
    ]
    const data1 = [
        {
            src:"/Images/egusi.jpg",
            name:"Egusi Soup",
            price: "$30",
            id:1,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:2,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:3,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:4,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:5,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:6,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:7,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:8,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:9,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:10,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:11,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:12,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:13,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:14,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:15,
        }
    ]
    const data2 = [
        {
            src:"/Images/copy.png",
            name:"Copy Soup",
            price: "$30",
            id:1,
        },
        {
            src:"/Images/copy.png",
            name:"Copy pngp",
            price: "$30",
            id:2,
        },
        {
            src:"/Images/copy.png",
            name:"Bitter Leave Soup",
            price: "$30",
            id:3,
        },
        {
            src:"/Images/copy.png",
            name:"Copy pngp",
            price: "$30",
            id:4,
        },
        {
            src:"/Images/copy.png",
            name:"Bitter Leave Soup",
            price: "$30",
            id:5,
        },
        {
            src:"/Images/copy.png",
            name:"Copy pngp",
            price: "$30",
            id:6,
        },
        {
            src:"/Images/copy.png",
            name:"Bitter Leave Soup",
            price: "$30",
            id:7,
        },
        {
            src:"/Images/copy.png",
            name:"Copy pngp",
            price: "$30",
            id:8,
        },
        {
            src:"/Images/copy.png",
            name:"Bitter Leave Soup",
            price: "$30",
            id:9,
        },
        {
            src:"/Images/copy.png",
            name:"Copy pngp",
            price: "$30",
            id:10,
        },
        {
            src:"/Images/copy.png",
            name:"Bitter Leave Soup",
            price: "$30",
            id:11,
        },
        {
            src:"/Images/copy.png",
            name:"Copy pngp",
            price: "$30",
            id:12,
        },
        {
            src:"/Images/copy.png",
            name:"Bitter Leave Soup",
            price: "$30",
            id:13,
        },
        {
            src:"/Images/copy.png",
            name:"Copy pngp",
            price: "$30",
            id:14,
        },
        {
            src:"/Images/copy.png",
            name:"Bitter Leave Soup",
            price: "$30",
            id:15,
        }
    ]
    const data3 = [
        {
            src:"/Images/egusi.jpg",
            name:"Egusi Soup",
            price: "$30",
            id:1,
        },
        {
            src:"/Images/oha.jpg",
            name:"Oha Soup",
            price: "$30",
            id:2,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:3,
        },
        {
            src:"/Images/bitterleave.jpg",
            name:"Bitter Leave Soup",
            price: "$30",
            id:4,
        }
    ]
    return (
        <div>
            <div className="relative landing_bg_image">
                {/* <svg className="-mt-[50px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#EACDBE" fill-opacity="1" d="M0,96L80,128C160,160,320,224,480,208C640,192,800,96,960,64C1120,32,1280,64,1360,80L1440,96L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path></svg>
                <svg className="" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#EACDBE" fill-opacity="1" d="M0,96L80,128C160,160,320,224,480,208C640,192,800,96,960,64C1120,32,1280,64,1360,80L1440,96L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path></svg> */}
                
                {/* <svg className="-mt-[150px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#EACDBE" fill-opacity="1" d="M0,192L80,202.7C160,213,320,235,480,213.3C640,192,800,128,960,128C1120,128,1280,192,1360,224L1440,256L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#EACDBE" fill-opacity="1" d="M0,192L80,202.7C160,213,320,235,480,213.3C640,192,800,128,960,128C1120,128,1280,192,1360,224L1440,256L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path></svg> */}
                
                <svg className="-mt-25" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 220"><path fill="#EACDBE" fillOpacity="1" d="M0,160L80,170.7C160,181,320,203,480,186.7C640,171,800,117,960,96C1120,75,1280,85,1360,90.7L1440,96L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path></svg>
                <div className="flex justify-between">
                    <div className="max-w-125 pt-20 ml-15 my-auto">
                        <div className="pb-1">
                            <span className={`${roboto.className} font-thin text-[#69686D] font-roboto text-4xl`}>
                                FRESHLY PREPARED
                            </span>
                        </div>
                        <div className="flex">
                            <span className="text-[70px] leading-15 text-[#DEAB99] font-bold ">
                                AFRICAN 
                            </span>
                            <span className="text-[#DEAB99] mt-auto text-xl">
                                MEAL
                            </span>
                        </div>
                        <div className="pt-5">
                            <Link href={"/"} className="bg-white px-10 text-colors-400 rounded-2xl py-2 text-sm font-bold">
                                Order now
                            </Link>
                        </div>
                    </div>
                    <div>
                        <Image 
                            src={"/Images/AfriFoodo.png"}
                            height={500}
                            width={600}
                            alt="AfriFoodos Ditch"
                        />
                    </div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 220"><path fill="#EACDBE" fillOpacity="1" d="M0,160L80,170.7C160,181,320,203,480,186.7C640,171,800,117,960,96C1120,75,1280,85,1360,90.7L1440,96L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path></svg>
               
            </div>
            <div className="pt-12">
                <CustomTitile 
                    title={"Categories"}
                    body={""}
                />
                {data && (
                    <div className="pt-8">
                        <ListTypeTwo data={data1}/>
                    </div>
                )}
            </div>
            <div className="pt-12">
                <CustomTitile 
                    title={"Top Order"}
                    body={"Lorem ipsum dolor sit amet consectetur adipisicing"}
                />
                {data && (
                    <div className="pt-8">
                        <ListTypeOne data={data}/>
                    </div>
                )}
            </div>
            <div className="pt-12">
                <CustomTitile 
                    title={"Light meal"}
                    body={"Drinks.Chops"}
                />
                {data && (
                    <div className="pt-8">
                        <ListTypeThree data={data2}/>
                    </div>
                )}
                <div className=' max-w-300 mx-auto relative flex'>
                    <div className="mt-10 bg-[#776560] rounded w-full flex items-center justify-center">
                        <Link href={"/"} className='items-center justify-center px-15 py-1.5 flex text-[#DCCFCE] font-semibold '>
                            <span className="pr-2">
                                View all
                            </span>
                            <ArrowRight />
                        </Link>

                    </div>
                </div>
            </div>
            <div className="pt-12">
                <CustomTitile 
                    title={"Varieties"}
                    body={"Grills.Shawarma"}
                />
                {data && (
                    <div className="pt-8">
                        <ListTypeFour data={data3}/>
                    </div>
                )}
            </div>
            <div className="mt-14 bg-white pt-12">
                <div className="
                        
                        grid grid-cols-2 
                        max-w-250 mx-auto 
                        rounded-2xl
                        
                        border border-[#EACDBE]
                    "
                >
                    <div className="border-r border-[#EACDBE]">
                        <div className="border-b border-[#EACDBE]">
                            <div className="text-3xl font-semibold text-colors-400 text-center py-5">
                                Make Custom Order
                            </div>
                        </div>
                        <form>
                            <div className="p-10">
                                <CustomForm 
                                    pad={false}
                                    title={"Full name"} 
                                    placeholder={"John Doe..."}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Address"} 
                                    placeholder={"Enter your address..."}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Zip code"} 
                                    placeholder={"4020"}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Phone number"} 
                                    placeholder={"+437689..."}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Describe your order"} 
                                    placeholder={"Start typing..."}
                                    type={"text"}
                                    isTextArea={true}
                                    required={true}
                                />
                                <div className="flex pt-8">
                                    <button type="submit" className='cursor-pointer text-sm w-full text-[#DCCFCE] rounded-xl font-semibold px-4 py-2.5 bg-[#776560]'>
                                        Place order
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div>
                        <div className="border-b border-[#EACDBE]">
                            <div className="text-3xl font-semibold text-colors-400 text-center py-5">
                                Contact Us
                            </div>
                        </div>
                        <form>
                            <div className="p-10">
                                <CustomForm 
                                    pad={false}
                                    title={"Full name"} 
                                    placeholder={"John Doe..."}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Address"} 
                                    placeholder={"Enter your address..."}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Type of event"} 
                                    placeholder={"Birthday party..."}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Phone number"} 
                                    placeholder={"+437689..."}
                                    type={"text"}
                                    required={true}
                                />
                                <CustomForm 
                                    title={"Describe your event"} 
                                    placeholder={"Start typing..."}
                                    type={"text"}
                                    isTextArea={true}
                                    required={true}
                                />
                                <div className="flex pt-8">
                                    <button type="submit" className='cursor-pointer text-sm w-full text-[#DCCFCE] rounded-xl font-semibold px-4 py-2.5 bg-[#776560]'>
                                        Submit
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 220"><path fill="#1E1E1E" fillOpacity="1" d="M0,160L80,170.7C160,181,320,203,480,186.7C640,171,800,117,960,96C1120,75,1280,85,1360,90.7L1440,96L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path></svg>
            </div>
            <Footer />
        </div>
    );
}
