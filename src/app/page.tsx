"use client"

import { useState } from "react";

// import Image from "next/image";
function Arvore({tamanho}: {tamanho: number}) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-green-800 " style={{
        width: `${tamanho * 10 +30}px`,
        height: `${tamanho * 10 +30}px`
      }}></div>
      <div className="bg-orange-800 "
      style={{
        width: `${tamanho * 5 +10}px`,
        height: `${tamanho * 8 +10}px`
      }}></div>
    </div>
  )
}


export default function Home() {
  const [tamanho, setTamanho] = useState(1)
  return (
    <div className="flex flex-col justify-center items-center h-screen"
    onClick={() =>{
      setTamanho(tamanho+1)
    }}
    >
      <h1>Arvore: {tamanho}</h1>
      <Arvore tamanho={tamanho}/>
    </div>
  );
}
