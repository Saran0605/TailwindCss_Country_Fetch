import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Detail() {
  const [detail, setDetail] = useState(null);
  const [borders, setBorders] = useState([]);
  const [flags, setFlags] = useState([]);
  const { name } = useParams();
  const decoded = decodeURIComponent(name);

  async function fetchCountryByName() {
    try {
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${decoded}?fullText=true`
      );
      const data = await res.json();
      setDetail(data[0]);
      setBorders(data[0].borders || []);
    } catch (err) {
      console.error("Error fetching country:", err);
    }
  }

  async function fetchFlags(borderCodes) {
    if (!borderCodes.length) return;
    try {
      const res = await fetch(
        `https://restcountries.com/v3.1/alpha?codes=${borderCodes.join(",")}`
      );
      const data = await res.json();
      const flagUrls = data.map((c) => c.flags.png);
      setFlags(flagUrls);
    } catch (err) {
      console.error("Error fetching border flags:", err);
    }
  }

  useEffect(() => {
    fetchCountryByName();
  }, []);

  useEffect(() => {
    if (borders.length > 0) {
      fetchFlags(borders);
    }
  }, [borders]);

  return (
    <>
      {detail ? (
        <div className="font-sans">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 mx-auto my-12 max-w-6xl w-[92%] p-6 bg-white border border-gray-200 rounded-xl shadow-md">
            
            <div className="flex-shrink-0 w-full md:w-1/2 flex flex-col items-center">
              <h2 className="text-3xl font-bold mb-5 text-center md:text-left">
                {detail.name?.common}
              </h2>
              <img
                src={detail.flags.png}
                alt={detail.name?.common}
                className="w-full max-w-[400px] h-auto border border-gray-300 rounded-xl object-contain shadow"
              />
            </div>

            <div className="flex-1 text-base sm:text-lg leading-relaxed space-y-2">
              <p><b>Native Name:</b> {Object.values(detail.name?.nativeName || {})[0]?.common}</p>
              <p><b>Capital:</b> {detail.capital?.[0]}</p>
              <p><b>Population:</b> {detail.population?.toLocaleString()}</p>
              <p><b>Region:</b> {detail.region}</p>
              <p><b>Sub-region:</b> {detail.subregion}</p>
              <p><b>Area:</b> {detail.area?.toLocaleString()} km²</p>
              <p><b>Country Code:</b> {detail.cca2}</p>
              <p><b>Languages:</b> {Object.values(detail.languages || {}).join(", ")}</p>
              <p>
                <b>Currencies:</b>{" "}
                {Object.values(detail.currencies || {})
                  .map((c) => c.name + " (" + c.symbol + ")")
                  .join(", ")}
              </p>
              <p><b>Timezones:</b> {detail.timezones?.join(", ")}</p>
            </div>
          </div>

          <div className="max-w-6xl w-[92%] mx-auto my-10 p-6 bg-white border border-gray-200 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-6">Neighbour Countries</h3>
            {flags.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {flags.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt="border flag"
                    className="w-full h-28 sm:h-32 object-cover border border-gray-300 rounded-lg shadow hover:scale-105 transition-transform duration-200"
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No border countries</p>
            )}
          </div>
        </div>
      ) : (
        <h1 className="text-center mt-10 text-lg">Loading...</h1>
      )}
    </>
  );
}
export default Detail;
