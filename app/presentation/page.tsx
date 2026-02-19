import Card from "@/app/components/card";
import Slot from "@/app/components/aiToolsSlot";

export default function Presentation() {
    return <Card>
        <p className="font-bold md:text-2xl text-lg text-red-500">Here are some tools to help you 😝</p>
        <p className="text-red-400 text-md">You can click on any of the tools below to open.</p>
        <Slot img="/chatgpt.png" name="ChatGPT" link="https://chatgpt.com/" />
        <Slot img="/canva.png" name="Canva" link="https://canva.com/" />
        <Slot img="/scholar.png" name="Google Scholar For Research" link="https://scholar.google.com/" />
        <Slot img="/notebooklm.png" name="Google NotebookLM" link="https://notebooklm.google.com/" />
    </Card>
}