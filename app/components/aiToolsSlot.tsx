import Link from "next/link";
import Image from 'next/image'

export default function Slot({img, name, link}: {img: string, name:string, link: string}) {
    return <div className="bg-amber-50 p-4 rounded-xl mt-3 mb-5  ">
            <Link href={link} target="_blank" className=" flex flex-row items-center gap-5 text-lg font-bold text-gray-800 mb-2 ml-2"> <Image src={img} alt={name} width="64" height="64" className="rounded-xl"/>{name}</Link>
    </div>
}