import { useState } from "react";
import useUsers from "./hooks/useUsers";

import UsersHeader from "./components/UsersHeader";
import UsersSearch from "./components/UsersSearch";
import UsersTable from "./components/UsersTable";
import UsersPagination from "./components/UsersPagination";
import CreateUserModal from "./components/CreateUserModal";
import UserTransactionsModal from "./components/UsersTransactionsModal";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import AssignExamModal from "./components/AssignExamModal";

export default function UsersPage() {
  const {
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
  } = useUsers();

  const [showModal, setShowModal] = useState(false);
  const [transactionModal, setTransactionModal] = useState(false);
  const [examModalUser, setExamModalUser] = useState(null);

  const [selectedUser, setSelectedUser] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    action: null,
  });

  const openTransactions = async (user) => {
    setSelectedUser(user);
    setTransactionModal(true);
    fetchTransactions(user._id, 1);
  };

  return (
    <div>
      <UsersHeader onCreate={() => setShowModal(true)} />

      <UsersSearch search={search} setSearch={setSearch} setPage={setPage} />

      <UsersTable
        users={users}
        loading={loading}
        creditInputs={creditInputs}
        setCreditInputs={setCreditInputs}
        handleCreditChange={handleCreditChange}
        handlePermissionToggle={handlePermissionToggle}
        handleToggleDisable={handleToggleDisable}
        openTransactions={openTransactions}
        setConfirmDialog={setConfirmDialog}
        setExamModalUser={setExamModalUser}
      />

      <UsersPagination page={page} totalPages={totalPages} setPage={setPage} />

      <CreateUserModal
        open={showModal}
        onClose={() => setShowModal(false)}
        refresh={fetchUsers}
      />

      <UserTransactionsModal
        isOpen={transactionModal}
        onClose={() => setTransactionModal(false)}
        selectedUser={selectedUser}
        transactions={transactions}
        txPage={txPage}
        txTotalPages={txTotalPages}
        fetchTransactions={fetchTransactions}
      />

      <ConfirmDialog
        isOpen={confirmDialog.open}
        title="Confirm Action"
        message="Are you sure you want to change this user's status?"
        onClose={() => setConfirmDialog({ open: false })}
        onConfirm={confirmDialog.action}
      />
      <AssignExamModal
        open={!!examModalUser}
        onClose={() => setExamModalUser(null)}
        user={examModalUser}
      />
    </div>
  );
}
