import Image from 'next/image'
import React from 'react'

const UpgradeCard = () => {
  return (
    <div>
        <div className="card bg-amber-200 h-40 w-40 rounded-lg flex flex-col items-center justify-center gap-2 mt-8">
            <h1 className="text-xl  text-black ">Upgrade to Pro</h1>
            <p className="text-gray-600">uprgrage to pro</p>
            <Image src={"/next.svg"} height={60} width={60} alt="logo"/>
            <button>Upgrade Now</button>
          </div>
    </div>
  )
}

export default UpgradeCard