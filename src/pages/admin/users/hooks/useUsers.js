import { useEffect, useState } from "react";
import {
  getUsers,
  updatePermissions,
  updateCredits,
  toggleUserStatus,
  getUserTransactions,
} from "../../../../api/users.api";
import { useDebouncedValue } from "../../../../hooks/useRateLimitedValue";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 400);

  const [creditInputs, setCreditInputs] = useState({});

  const [transactions, setTransactions] = useState([]);
  const [txPage, setTxPage] = useState(1);
  const [txTotalPages, setTxTotalPages] = useState(1);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsers({
        page,
        limit: 10,
        search: debouncedSearch,
      });

      setUsers(res.data.users || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, debouncedSearch]);

  const handleCreditChange = async (id) => {
    const value = parseInt(creditInputs[id]);
    if (isNaN(value)) return;

    await updateCredits(id, value);
    setCreditInputs((prev) => ({ ...prev, [id]: "" }));
    fetchUsers();
  };

  const handlePermissionToggle = async (user, field) => {
    await updatePermissions(user._id, {
      ...user.permissions,
      [field]: !user.permissions[field],
    });

    fetchUsers();
  };

  const handleToggleDisable = async (user) => {
    await toggleUserStatus(user._id, !user.softDisabled);
    fetchUsers();
  };

  const fetchTransactions = async (userId, pageNumber) => {
    const res = await getUserTransactions(userId, pageNumber);
    const data = res.data.transactions || {};
    setTransactions(data.transactions || []);
    setTxTotalPages(data.totalPages || 1);
    setTxPage(pageNumber);
  };

  return {
    users,
    loading,
    page,
    totalPages,
    search,
    setSearch,
    setPage,
    creditInputs,
    setCreditInputs,
    transactions,
    txPage,
    txTotalPages,
    fetchTransactions,
    handleCreditChange,
    handlePermissionToggle,
    handleToggleDisable,
    fetchUsers,
  };
}
