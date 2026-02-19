'use client';
export default function Card({children}: {children: React.ReactNode}) {
    return <div className="bg-amber-50 p-4 w-[80%] md:w-1/2 mx-auto rounded-xl mt-3 mb-5 shadow-xl/20 flex flex-col">
    {children}
    </div>
}   