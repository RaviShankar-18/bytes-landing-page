import { Search } from "lucide-react";

function SearchBox() {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

      <input
        type="search"
        placeholder="Search here..."
        className="bg-black text-white border border-cyan-400 rounded-lg pl-10 pr-4 py-2 w-full md:w-64"
      />
    </div>
  );
}

export default SearchBox;
