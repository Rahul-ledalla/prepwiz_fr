export default function UsersHeader({ onCreate }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-semibold">User Management</h2>

      <button
        onClick={onCreate}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        + Create User
      </button>
    </div>
  );
}
