export default function UsersSearch({ search, setSearch, setPage }) {
  const handleChange = (e) => {
    setPage(1); // reset pagination when searching
    setSearch(e.target.value);
  };

  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={handleChange}
        className="border p-2 rounded w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
