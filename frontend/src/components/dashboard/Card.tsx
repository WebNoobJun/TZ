import styles from "./Card.module.css";

interface IProps {
  id: number;
  img: string[];
  title: string;
  category: string;
  brand: string;
  article: string;
  estimation: number;
  price: number;
}

export default function Card({ card }: { card: IProps }) {

  return (
    <div className={styles.container}>
      <div className={styles.product}>
        <div className={styles.titleProduct}>
          <input className={styles.checkbox} type="checkbox" />
          <img className={styles.images} src={`${card.img}`} alt="" />
          <div className={styles.nameProduct}>
            <p className={styles.title}>{card.title}</p>
            <p className={styles.category}>{card.category}</p>
          </div>
        </div>
        <div className={styles.filters}>
          <p className={styles.brand}>{card.brand}</p>
          <p className={styles.article}>{card.article}</p>
          <p className={styles.estimation}>
            <span style={{ color: card.estimation < 3.5 ? "red" : "" }}>
              {card.estimation.toString().length > 3
                ? card.estimation.toString().slice(0, -1)
                : card.estimation}
            </span>
            /5
          </p>
          <p className={styles.price}>{card.price}</p>
          <div className={styles.options}>
            <button className={styles.btnAdd}>
              <img src="/plus.svg" alt="" />
            </button>
            <button className={styles.btnOption}>
              <img src="/dots.svg" alt="" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
