import "./ActivityItem.css";

function ActivityItem({ activity, onDelete }) {
  return (
    <div className="activity-item">
      <div className="activity-item__left">
        <div className="activity-item__dot" />
        <span className="activity-item__text">{activity.text}</span>
      </div>
      <button
        className="activity-item__btn-delete"
        onClick={() => onDelete(activity.id)}
      >
        Hapus
      </button>
    </div>
  );
}

export default ActivityItem;
