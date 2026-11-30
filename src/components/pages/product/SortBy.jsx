export default function SortBy() {
    return (
      <select
        defaultValue="featured"
        className="h-[35px] w-[145px] cursor-pointer rounded-[8px]  bg-white shadow-[0_2px_12px_rgba(0,0,0,0.07)] transition-all duration-300 px-2 text-[14px] text-black outline-none"
      >
        <option value="featured">Sort by: featured</option>
        <option value="price-asc">Price: ascending </option>
        <option value="price-desc">Price: descending </option>
        <option value="newest">New Arrivals</option>
      </select>
    );
  }