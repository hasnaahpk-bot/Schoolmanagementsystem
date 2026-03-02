import ApprovedEventsView from "../ApprovedEventsView";

const AdminEvents = () => {
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-6">Approved Events</h1>
      <ApprovedEventsView />
    </div>
  );
};

export default AdminEvents;