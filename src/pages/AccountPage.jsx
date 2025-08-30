export default function AccountPage() {
  return (
    <div className="grid md:grid-cols-2 min-h-[80vh]">
      {/* left side image */}
      <div className="hidden md:flex items-center justify-center bg-gray-50">
        <img
          src="https://dummyimage.com/400x400/eee/000&text=Cart+Image"
          alt="shopping"
          className="max-h-[400px] object-contain"
        />
      </div>

      {/* right form */}
      <div className="flex items-center justify-center p-8">
        <div className="max-w-sm w-full">
          <h1 className="text-2xl font-semibold mb-6">ENTER MOBILE NUMBER</h1>
          <div className="flex items-center border rounded overflow-hidden mb-4">
            <span className="px-3 text-green-600">+91</span>
            <input
              type="text"
              placeholder="Enter Whatsapp no.*"
              className="flex-1 px-3 py-2 outline-none"
            />
          </div>
          <button className="w-full bg-black text-white py-3 font-semibold">
            CONFIRM NUMBER
          </button>
        </div>
      </div>
    </div>
  );
}
