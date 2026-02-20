import Modal from "../../../../components/common/Modal";

export default function UserTransactionsModal({
  isOpen,
  onClose,
  selectedUser,
  transactions,
  txPage,
  txTotalPages,
  fetchTransactions,
}) {
  if (!selectedUser) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Credit Transactions - ${selectedUser.name}`}
    >
      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Amount</th>
            <th className="p-2">Type</th>
            <th className="p-2">Date</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((tx) => (
            <tr key={tx._id} className="border-b text-center">
              <td
                className={`p-2 ${
                  tx.amount > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {tx.amount}
              </td>
              <td className="p-2">{tx.type}</td>
              <td className="p-2">{new Date(tx.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-center gap-3 mt-4">
        <button
          disabled={txPage === 1}
          onClick={() => fetchTransactions(selectedUser._id, txPage - 1)}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Prev
        </button>

        <span>
          {txPage} / {txTotalPages}
        </span>

        <button
          disabled={txPage === txTotalPages}
          onClick={() => fetchTransactions(selectedUser._id, txPage + 1)}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Next
        </button>
      </div>
    </Modal>
  );
}
