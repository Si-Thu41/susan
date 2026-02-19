import Card from "./components/card";
import Link from "next/link";
import PlayCircleIcon from '@mui/icons-material/PlayCircle';

export default function Home() {
  return (
    <Card>
      <p className="text-2xl font-bold text-gray-800 mb-2">Take a quick break for recreation?</p>
      <p className="text-xl py-2">Songs:</p>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/vwp8Ur6tO-8?si=KqxFdhM3Y0aQCAKz'>You Belong With Me - Taylor Swift <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/u7XjPmN-tHw?si=SdrpEea2qyPMHnfJ'>Just The Way You Are - Bruno Mars <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/ILJkRQwhDec?si=HsUVi1I-W9LAe00N'>That's The Way It Is - Music Love Travel (Cover) <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/QvL--i2ICLU?si=4RGeEZljVyozB06t'>A Thousand Miles - Vanessa Carlton  <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/sElE_BfQ67s?si=Rm7JslNdDSPx9-k6'>Apocalypse - Cigarettes After Sex <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/tGv7CUutzqU?si=12buf9gjRPO_KBNh'>About You - The 1975 <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/AU8aAg7Z6Sg?si=yvP3leSsqIFz3lSJ'>Phan Thar Nan Taw - A Sai <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
      <Link className="text-red-600 text-sm md:text-md py-2" target="_blank" href='https://youtu.be/UXb5XtZddo0?si=fkHO3_yUeSdoQLLK'>Yu - Mie Mie Win Pe <PlayCircleIcon className="text-purple-500" fontSize="small"/></Link>
    </Card>
  );
}
