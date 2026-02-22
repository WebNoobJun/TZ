import { useEffect, useState } from "react";
import styles from "./AuthModal.module.css";
import ErrorTable from "./ErrorTable";

import { useNavigate } from "react-router-dom";

export default function AuthModal() {
  const navigate = useNavigate();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [viewPassword, setViewPassword] = useState(false);
  const [error, setError] = useState("");
  const [checkbox, setCheckbox] = useState(false);

  const loginUser = () => {
    fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: login,
        password: password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        if (data.accessToken) {
          if (checkbox) {
            localStorage.setItem("accessToken", data.accessToken);
            localStorage.setItem("refreshToken", data.refreshToken);
          } else {
            sessionStorage.setItem("accessToken", data.accessToken);
            sessionStorage.setItem("refreshToken", data.refreshToken);
          }
          navigate("/dashboard");
        }

        setError(data?.message);
        setTimeout(() => setError(""), 1500);
      })
      .catch((err) => {
        setError(err);
        setTimeout(() => setError(""), 1500);
      });
  };

  useEffect(() => {
    const localAccess = localStorage.getItem("accessToken");
    const localRefresh = localStorage.getItem("refreshToken");
    const sessionAccess = sessionStorage.getItem("accessToken");
    const sessionRefresh = sessionStorage.getItem("refreshToken");

    if(localAccess || localRefresh || sessionAccess || sessionRefresh){
      navigate("/dashboard");
    }
  }, []);

  return (
    <div className={styles.modalOverlay}>
      <ErrorTable errorMessage={error} />
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.logo}>
            <img src="/logo.svg" alt="Логотип" />
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.modalBody}>
          <div className={styles.titleBody}>
            <h1 className={styles.title}>Добро пожаловать!</h1>
            <p className={styles.subtitle}>Пожалуйста, авторизируйтесь</p>
          </div>

          <div className={styles.containerForm}>
            <form className={styles.form} action="post">
              <div className={styles.formGroup}>
                <label htmlFor="username">Логин</label>
                <div className={styles.containerInput}>
                  <img src="/hum.svg" alt="" />
                  <input
                    required
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    type="text"
                    id="username"
                    name="username"
                  />
                  <img
                    className={styles.buttonInput}
                    onClick={() => setLogin("")}
                    src="/close.svg"
                    alt=""
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="password">Пароль</label>
                <div className={styles.containerInput}>
                  <img src="/lock.svg" alt="" />
                  <input
                    required
                    style={{ letterSpacing: viewPassword ? "" : "1.5px" }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={viewPassword ? "text" : "password"}
                    id="password"
                    name="password"
                  />
                  <img
                    onClick={() => setViewPassword((prev) => !prev)}
                    className={styles.buttonInput}
                    src="/eye.svg"
                    alt=""
                  />
                </div>
              </div>

              <div className={styles.formCheckbox}>
                <input type="checkbox" id="remember" name="remember" />
                <label
                  onClick={() => setCheckbox((prev) => !prev)}
                  htmlFor="remember"
                >
                  Запомнить данные
                </label>
              </div>

              <button
                type="submit"
                onClick={(e) => {
                  e.preventDefault();
                  loginUser();
                }}
                className={styles.submitButton}
              >
                Войти
              </button>
            </form>

            <div className={styles.divider}>
              <div className={styles.line}></div>
              <span>или</span>
              <div className={styles.line}></div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.modalFooter}>
          <p>
            Нет аккаунта? <a href="#">Создать</a>
          </p>
        </div>
      </div>
    </div>
  );
}
