import { useEffect, useState } from "react";
import styles from "./List.module.css";
import Card from "./Card";
import Pagination from "./Pagination";
import { useFilterStore } from "../../store/store";

interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

interface Meta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  brand: string;
  category: string;
  price: number;
  discountPercentage: number;
  availabilityStatus: string;
  stock: number;
  minimumOrderQuantity: number;
  weight: number;
  dimensions: Dimensions;
  images: string[];
  thumbnail: string;
  tags: string[];
  rating: number;
  returnPolicy: string;
  warrantyInformation: string;
  shippingInformation: string;
  meta: Meta;
  sku: string;
}

export default function List({search}: {search: string}) {
  const [product, setProduct] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalProduct, setTotalProduct] = useState<number>(0);
  const [filter, setFilter] = useState("");

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(totalProduct / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const { filterStore, setFilterStore } = useFilterStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:3000/product?page=${currentPage}&filter=${filterStore}&search=${search}`);
        const data = await res.json();

        console.log('ru')

        setProduct(data.products);
        setTotalProduct(data.total);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentPage, filterStore, search]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.productName}>
          <input type="checkbox" />
          <p>Наименование</p>
        </div>
        <div className={styles.filters}>
          <div onClick={() => setFilterStore("brand")}><p>Вендор</p></div>
          <div onClick={() => setFilterStore("article")}><p>Артикул</p></div>
          <div onClick={() => setFilterStore("rating")}><p>Оценка</p></div>
          <div onClick={() => setFilterStore("price")}><p>Цена, ₽</p></div>
        </div>
      </div>

      <div className={styles.main}>
        {loading && <div className={styles.loader}></div>}

        {!loading &&
          product?.map((item) => (
            <Card
              key={item.id}
              card={{
                id: item.id,
                img: item.images,
                title: item.title,
                brand: item.brand,
                category: item.category,
                price: item.price,
                estimation: item.rating,
                article: item.sku,
              }}
            />
          ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.count}>
          <p>
            Показано {startIndex + 1}-
            {Math.min(endIndex, totalProduct)} из {totalProduct}
          </p>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}