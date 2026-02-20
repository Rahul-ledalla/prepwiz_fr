import AdminPagination from "../../../../components/common/admin/AdminPagination";

export default function UsersPagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  return (
    <AdminPagination
      page={page}
      totalPages={totalPages}
      onPrev={() => setPage(page - 1)}
      onNext={() => setPage(page + 1)}
      className="rounded-b-2xl"
    />
  );
}
