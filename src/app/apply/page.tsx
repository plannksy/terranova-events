export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-[#0b0f1a] text-white px-6 py-16">
      
      <div className="max-w-3xl mx-auto">
        
        <h1 className="text-5xl font-bold mb-4 text-center">
          Event Application
        </h1>

        <p className="text-gray-400 text-center mb-12">
          Fill out the form below to apply for the TerraNova Event.
        </p>

        <div className="bg-[#121826] border border-[#1f2937] rounded-2xl p-8 shadow-2xl">
          
          <form className="flex flex-col gap-6">

            <div>
              <label className="block mb-2 text-gray-300">
                Minecraft Username
              </label>

              <input
                type="text"
                placeholder="Enter your username"
                className="w-full bg-[#0b0f1a] border border-[#2d3748] rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                Discord Username
              </label>

              <input
                type="text"
                placeholder="Enter your Discord username"
                className="w-full bg-[#0b0f1a] border border-[#2d3748] rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                Age
              </label>

              <input
                type="number"
                placeholder="Enter your age"
                className="w-full bg-[#0b0f1a] border border-[#2d3748] rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                Why do you want to participate?
              </label>

              <textarea
                placeholder="Tell us why you'd be a good fit..."
                rows={5}
                className="w-full bg-[#0b0f1a] border border-[#2d3748] rounded-xl px-4 py-3 outline-none focus:border-cyan-400 resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-cyan-400 text-black font-bold text-lg py-4 rounded-xl hover:scale-[1.02] transition"
            >
              Submit Application
            </button>

          </form>

        </div>

      </div>

    </main>
  );
}