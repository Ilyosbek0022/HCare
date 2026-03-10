import Image from 'next/image'
import React from 'react'

const ProfileCard = () => {
  return (
    <div>
      <div className="profile profile-container">
  <div className="profile__image">
    <Image src={"/donk.jpg" } height={60} width={80} alt='profile picture'/>
  </div>
  <div className="flex profile__details default-font">
    <div className="profile__name">John Doe</div>
    <div className="profile__number text-black">healthcare@gmail.com</div>
  </div>
</div>
    </div>
  )
}

export default ProfileCard