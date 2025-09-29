import { useNavigate } from "react-router-dom";

function CountryList({ flags, name, currency, timezones }) {
  const navigate = useNavigate();

  function openMap(name) {
    const url = `https://www.google.com/maps/search/?api=1&query=${name}`;
    window.open(url, "_blank");
  }

  return (
    <div className="font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 w-[90%] max-w-[620px] border border-gray-300 rounded-md shadow-sm mx-auto mb-5 p-5">
        
        {/* Flag */}
        <img
          src={flags}
          alt=""
          className="w-[120px] h-[80px] sm:w-[150px] sm:h-[120px] object-contain mx-auto sm:mx-0"
        />

        {/* Text + Buttons */}
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-lg font-semibold mb-1">{name}</h2>
          <p className="text-gray-700">Currency : {currency}</p>
          <p className="text-gray-700">Current date and time : {timezones}</p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-3">
            <button
              type="button"
              onClick={() => openMap(name)}
              className="flex-1 min-w-[120px] border-2 border-blue-600 text-blue-600 px-4 py-2 font-semibold text-sm rounded-md transition hover:bg-blue-100"
            >
              Show Map
            </button>
            <button
              type="button"
              onClick={() =>
                navigate(`/detail/${encodeURIComponent(name)}`)
              }
              className="flex-1 min-w-[120px] border-2 border-blue-600 text-blue-600 px-4 py-2 font-semibold text-sm rounded-md transition hover:bg-blue-100"
            >
              Detail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default CountryList;
