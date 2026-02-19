const quotes=[
    "Hey, I know it is energy draining sometimes, but you are doing great. Fighting အမ",
    "Don't let those heavy feelings weigh you down အမ. Be beautiful, always.",
    "You are doing great, အမ Susan. I know you are strong and you can get through this.",
    "Hey, you! 1 2 3 Smile 😊. You have tried you best, အမ Susan."

]
import Card from "@/app/components/card";
import Image from "next/image";
export default function SeniorProject() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return <div><Card>
        <p className="text-gray-800 font-bold text-lg">{quotes[randomIndex]}</p>
    </Card>
    <div className="flex justify-center">
    <Image src="/susan.gif" alt="susan" width={200} height={200}  />
    </div>
    
    </div>
}