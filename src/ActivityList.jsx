import "./ActivityList.css";
import ActivityItem from "./ActivityItem";

function ActivityList({ items, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="activity-list__empty">
        <div className="activity-list__empty-icon">📭</div>
        <p className="activity-list__empty-title">Belum ada aktivitas</p>
        <p className="activity-list__empty-sub">
          Tambahkan aktivitas pertamamu di atas!
        </p>
      </div>
    );
  }
  return (
    <div>
      {items.map((activity) => (
        <ActivityItem
          key={activity.id}
          activity={activity}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ActivityList;
