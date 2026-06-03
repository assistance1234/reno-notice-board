import { useEffect, useState } from "react";

export default function Notices() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    const res = await fetch("/api/notices");
    const data = await res.json();
    setNotices(data);
  };

  return (
    <div className="notice-page">
      <div className="notice-container">
        <div className="notice-header">
          <h1>Notice Board</h1>
          <p>Stay updated with the latest announcements</p>
        </div>

        {notices.length === 0 ? (
          <div className="empty-box">
            No notices available.
          </div>
        ) : (
          <div className="notice-grid">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className={`notice-card ${
                  notice.priority === "Urgent"
                    ? "urgent-card"
                    : ""
                }`}
              >
                <div className="notice-top">
                  <span className="category">
                    {notice.category}
                  </span>

                  {notice.priority === "Urgent" && (
                    <span className="urgent-badge">
                      🚨 Urgent
                    </span>
                  )}
                </div>

                <h2>{notice.title}</h2>

                <p>{notice.body}</p>

                <div className="notice-footer">
                  <span>Publish Date</span>

                  <strong>
                    {new Date(
                      notice.publishDate
                    ).toLocaleDateString()}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}