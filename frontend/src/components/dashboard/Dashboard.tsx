import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";
import { useNavigate } from "react-router-dom";
import List from "./List";

export default function Dashboard() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  useEffect(() => {
    const localAccess = localStorage.getItem("accessToken");
    const localRefresh = localStorage.getItem("refreshToken");
    const sessionAccess = sessionStorage.getItem("accessToken");
    const sessionRefresh = sessionStorage.getItem("refreshToken");

    if (!localAccess && !localRefresh && !sessionAccess && !sessionRefresh) {
      navigate("/");
      return;
    }

    const refreshToken = localRefresh || sessionRefresh;
    const statusStorage = localRefresh ? "localStorage" : "sessionStorage";

    if (refreshToken) {
      fetch("http://localhost:3000/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (statusStorage === "localStorage") {
            localStorage.setItem("accessToken", data.accessToken);
          } else {
            sessionStorage.setItem("accessToken", data.accessToken);
          }
        })
        .catch((err) => console.error("Refresh failed:", err));
    }
  }, []);

  return (
    <div className={styles.container}>
      <header>
        <h3>Товары</h3>
        <div className={styles.containerInput}>
          <img src="/search.svg" alt="" />
          <input onChange={(e) => setSearch(e.target.value)} placeholder="Найти" type="text" />
        </div>
      </header>
      <main>
        <div className={styles.headerMain}>
          <h4>Все позиции</h4>
          <div className={styles.headerMainButtons}>
            <div className={styles.refreshButton}>
              <img src="/refreshButton.svg" alt="" />
            </div>
            <div className={styles.addButton}>
              <img src="/plusButton.svg" alt="" />
              <p>Добавить</p>
            </div>
          </div>
        </div>

        <List search={search} />
      </main>
    </div>
  );
}
