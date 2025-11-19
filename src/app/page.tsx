import Image from "next/image";
import { auth0 } from "@/lib/auth0";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";
import Profile from "@/components/Profile";
import { Menu } from "lucide-react";

import Navbar from "@/components/Navbar";
import Cards from "@/components/Cards";
import Footer from "@/components/Footer";


export default async function Home() {
  
  const session = await auth0.getSession();
  const user = session?.user;
  return (
    <div className="">
      <div className="  ">
  <div className="">
    
    {user ? (
      <div>
        <Navbar/>
        <Cards/>
        <Footer/>
      </div>

     

          ) : (
            <div className="flex flex-col items-center justify-center pt-64 space-y-6 w-full">
              <p className="action-text text-center text-base sm:text-1xl md:text-3xl lg:text-7xl mb-4">
                Welcome!

              </p>
              <p className="action-text text-center items-center text-base sm:text-sm md:text-xl lg:text-2xl mb-4">Please log in to access your protected content.</p>
              <LoginButton />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
