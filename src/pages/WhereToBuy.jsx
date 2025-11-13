import SEO from '../components/SEO.jsx';

export default function WhereToBuy() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <SEO
        title="Lay’s Demo – Where to Buy"
        description="Find where to buy Lay’s in your area."
      />

      <h1 className="text-3xl font-bold mb-4">Where to Buy</h1>
      <p className="text-lg mb-8">
      </p>

      {/* Example product card */}
      <div className="border rounded-lg shadow-md p-6 flex items-center justify-between bg-white">
        <div>
          <h2 className="text-xl font-semibold">Lay’s Classic Potato Chips</h2>
          <p className="text-gray-600 mt-1">Crispy, salty, and delicious – a timeless favorite!</p>
          <p className="text-yellow-600 font-bold mt-2">$3.49</p>
        </div>
        <img
          src="https://www.google.com/imgres?q=Lay%E2%80%99s%20Classic%20Potato%20Chips&imgurl=https%3A%2F%2Fwww.lays.com%2Fsites%2Flays.com%2Ffiles%2F%2F2025-10%2FHomepage%2520Banner%25201920x715%25201.0%2520EN.png&imgrefurl=https%3A%2F%2Fwww.wikigen.ai%2Fwiki%2FLay%2527s&docid=su8OtY5GAAMzHM&tbnid=0wVZUckHWfUbpM&vet=12ahUKEwjL0azKju-QAxUvlJUCHc3xLpYQM3oFCIEBEAA..i&w=1920&h=715&hcb=2&itg=1&ved=2ahUKEwjL0azKju-QAxUvlJUCHc3xLpYQM3oFCIEBEAA"
          alt="Lay’s Classic Potato Chips"
          className="w-24 h-24 object-cover rounded-md ml-6"
        />
        <button className="ml-6 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
          Buy Now
        </button>
      </div>
    </div>
  );
}