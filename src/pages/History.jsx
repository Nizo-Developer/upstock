import { useState } from "react";
import styles from "../css/pages/History.module.css";
import { Calendar, Search } from "lucide-react";
import { useHistory } from "../contexts/HistoryContext";
import { useProduct } from "../contexts/ProductContext";
import clsx from "clsx";
import { hisLong } from "../js/utils/dateHistory";

export default function History() {
  const [search, setSearch] = useState("");

  const { product, setProduct } = useProduct();
  const { history, setHistory } = useHistory();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.head}>
          <div className={styles.search}>
            <Search color="#757575" />
            <input
              className={styles.inputSearch}
              placeholder="Search:"
              onInput={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.items}>
          {Object.entries(history).map(([key, value], index) => {
            console.log();
            return (
              <div className={styles.item}>
                <div className={styles.topItem}>
                  <div className={styles.summary}>
                    <div className={styles.summaryIn}>
                      <div className={styles.summaryLabel}>Stock In</div>
                      <div className={styles.summaryNum}>
                        {console.log(Object.values(value))}
                        {Object.values(value).reduce((a, c) => {
                          console.log(
                            c
                          );
                          return (
                            a +
                            Object.values(c)
                              .filter((n) => n > 0)
                              .reduce((ax, cx) => ax + cx)
                          );
                        })}
                      </div>
                    </div>
                    <div className={styles.summaryOut}>
                      <div className={styles.summaryLabel}>Stock Out</div>
                      <div className={styles.summaryNum}></div>
                    </div>
                  </div>
                  <div className={styles.date}>
                    <Calendar size={18} strokeWidth={2.5} /> {hisLong(key)}
                  </div>
                </div>
                <div className={styles.bottomItem}>
                  {Object.entries(value).map(([keyVal, val]) => {
                    return (
                      <div className={styles.product}>
                        <div className={styles.productName}>{keyVal}</div>
                        <div className={styles.productWeight}>
                          {Object.entries(val).map(([keyWeight, valWeight]) => {
                            return (
                              <div className={styles.weight}>
                                <div className={styles.weightLabel}>
                                  <div className={styles.display}>
                                    {product[keyVal][keyWeight].display}
                                  </div>
                                  <div className={styles.value}>
                                    {product[keyVal][keyWeight].value} Gram
                                  </div>
                                </div>
                                <div
                                  className={clsx(
                                    styles.weightData,
                                    valWeight > 0 ? styles.blue : styles.green,
                                  )}
                                >
                                  {`${valWeight > 0 ? "+" : ""}${valWeight}`}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
