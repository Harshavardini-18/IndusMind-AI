function Navbar() {

  const today = new Date();

  const currentDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-white shadow-md px-8 py-5 flex justify-between items-center">

      <div>

        <h2 className="text-3xl font-bold text-slate-800">
          🏭 IndusMind AI
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          Industrial Knowledge Intelligence Platform
        </p>

      </div>

      <div className="flex items-center gap-6">

        <div className="text-right">

          <p className="text-sm text-gray-500">
            Today
          </p>

          <p className="font-semibold">
            {currentDate}
          </p>

        </div>

        <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center">
          🔔
        </div>

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold">
            H
          </div>

          <div>

            <p className="font-semibold">
              Harsha
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Navbar;