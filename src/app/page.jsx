import Image from "next/image";
import ProfileCard from "./components/Profile";
import Dashboard from "./components/treackers";

export default function Home() {
  return (
    <div className="all">
      <div className="main-background">

        <div className="left-sided">
<div className="logo">
  <Image
    src="/logo.png"
    alt="Logo"
    width={70}
    height={70}
  />  <span>HCare</span>
</div>
<div className="links">
  <a href="/about" >About</a>
  <a href="/services">Services</a>
  <a href="/contact">Contact</a>
  <a href="/about">About</a>
  <a href="/services">Services</a>
  <a href="/contact">Contact</a>
</div>
<div className="upgrade">
  <div className="card bg-amber-200 h-40 w-40 rounded-lg flex flex-col items-center justify-center gap-2 mt-8">
    <h1 className="text-xl  text-black ">Upgrade to Pro</h1>
    <p className="text-gray-600">uprgrage to pro</p>
    <Image src={"/next.svg"} height={60} width={60} alt="logo"/>
    <button>Upgrade Now</button>
  </div>
</div>
        </div>


        <div className="right-sided ">
          <div className="container">

          <header className="flex justify-between p-7">
            <div className="account"><ProfileCard/></div>
            <div className="log-in">
                <div >
    <button className="bsk-btn bsk-btn-default"> Sign In</button>
    <button className="bsk-btn bsk-btn-default"> Sign Up</button>
  </div>
            </div>
         
          </header>


          <main className="mt-3">
            <div className="between flex justify-between mt-6">
              <div className="text"><h1 >Health Overview</h1></div>
<div className="data">
  <select name="health-data" id="health-data">
    <option value="option1">Option 1</option>
    <option value="option2">Option 2</option>
    <option value="option3">Option 3</option>
  </select>
</div>
            </div>


<Dashboard/>
          </main>
        </div>
        </div>
        
      </div>
    </div>
  );
}

