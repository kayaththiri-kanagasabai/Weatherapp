import LogoutButton from "./LogoutButton";
import Profile from "./Profile";
export default function Navbar() {

    return (
        <div className="bg-[#1f1f28] text-white">
            <div className="w-full flex bg-blue-900 pt-1 justify-end">
                
                <div className="bg-blue-900 p-1  mt-2 justify-items-center mr-4  items-center">
                    <Profile />
                    <LogoutButton />
                </div>

            </div>

            {/* Header */}
            <div className="bg-gradient-to-b py-0 from-blue-900 to-transparent h-40 w-full flex flex-col items-center justify-center px-4">
                <h1 className="text-3xl font-semibold">🌤 Weather App</h1>


            </div>
        </div>
    )
}