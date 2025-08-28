"use client";

import { useState, useEffect } from "react";

export default function JokeFetcher() {
  const [joke, setJoke] = useState("");
  const [error, setError] = useState<string | null>(null);

  /* fetch function using try catch block */
  async function getJoke() {
    try {
      const response = await fetch("https://icanhazdadjoke.com/", {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        throw new Error("failed to fetch joke");
      }
      const data = await response.json();
      setJoke(data.joke);
      setError(null);
    } catch (error: unknown) {
  const errorMessage = error instanceof Error ? error.message : "An unknown error occurred"
  setError(errorMessage);
  setJoke("");
    }
  }
  /* fetch a joke when compnent mount */
  useEffect(() => {
    getJoke();
  }, []);

  return (
    <div className="flex flex-col h-screen  w-[80%] justify-center items-center m-auto">
      <div
        className="flex flex-col
                   h-auto  justify-center
                   container max-w-full lg:max-w-[40%]"
      >
        <button
          className="text-base text-white sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-serif 
        border-2 py-4 px-6 border-gray-500  
        cursor-pointer rounded-full 
        bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 "
        >
          Daily Laughs with Joke API
        </button>

        {/* output text */}
        <div className="flex flex-col  items-center text-2xl font-bold font-serif  m-auto">
          <h2 className="py-4">Joke of the day</h2>
          <div className="w-full font-sans font-light  text-gray-500">
            {error ? <p>Error: {error}</p> : <p className="py-2"> {joke || "Loading . . ."}</p>}
          </div>
        </div>
      </div>

      {/* buttons */}
      <div>
        <button
          className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-serif 
         py-4 px-6 border-gray-500 text-white 
        cursor-pointer rounded-md
         bg-gradient-to-r from-yellow-600 via-orange-500 to-red-400 "
          onClick={getJoke}
        >
          😂 Another one!
        </button>
      </div>
    </div>
  );
}
