export default function Input() {
    return (
        <div>
            {/* input section */}

            <div className="flex gap-2 pb-10 w-full max-w-md">
                <input
                    type="text"
                    placeholder="Enter a city"
                    className="flex-1 px-4 py-2 rounded-md bg-black border border-gray-400 text-white"
                />
                <button className="bg-purple-500 px-4 py-2 rounded-md hover:bg-purple-600 transition">
                    Add City
                </button>
            </div>
        </div>

    )
}