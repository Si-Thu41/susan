"use client"
const quotes=[
    "Hey, I know it is energy draining sometimes, but you are doing great. Fighting အမ",
    "Don't let those heavy feelings weigh you down အမ. Be beautiful, always.",
    "You are doing great, အမ Susan. I know you are strong and you can get through this.",
    "Hey, you! 1 2 3 Smile 😊. You did your best, အမ Susan.",
    "You are such a strong person, အမ Susan. ",

]

import React from "react";
import AutorenewIcon from '@mui/icons-material/Autorenew';
import Card from "@/app/components/card";
import Image from "next/image";

export default function SeniorProject() {
    const [currentQuote, setCurrentQuote] = React.useState(3);
    function refreshQuote() {
        let newIndex = Math.floor(Math.random() * quotes.length);
        setCurrentQuote(newIndex);
    }
    
    return <div>
        <Card>
        <div className="relative grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
            <p className="text-gray-800 font-bold text-lg col-span-5">{quotes[currentQuote]} </p>
            <AutorenewIcon className="text-blue-500 cursor-pointer " onClick={refreshQuote} />
        </div>
            
        
    </Card>
    <div className="flex justify-center">
    <Image src="/susan.gif" alt="susan" width={200} height={200}  />
    </div>
    
    </div>
}