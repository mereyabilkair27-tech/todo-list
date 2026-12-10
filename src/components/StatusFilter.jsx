import { useSearchParams } from "react-router";

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = searchParams.get("status") || "all";
  const handleStatusChange = (status) => {
    const nextParams = new URLSearchParams(searchParams);
    if (status === "all") {
      nextParams.delete("status");
    } else {
      nextParams.set("status", status);
    }
    nextParams.set("page", "0");
    if (!nextParams.get("limit")) {
      nextParams.set("limit", "99");
    }
    setSearchParams(nextParams);
  };

  return (
    <div>
      <label htmlFor="statusfilter">Show: </label>
      <select
        id="statusfilter"
        value={currentStatus}
        onChange={(event) => handleStatusChange(event.target.value)}
      >
        <option value="all">All Todos</option>
        <option value="active">Active Todos</option>
        <option value="completed">Completed Todos</option>
      </select>
    </div>
  );
}

export default StatusFilter;
