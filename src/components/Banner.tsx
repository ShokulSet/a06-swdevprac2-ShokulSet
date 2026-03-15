import styles from "./banner.module.css";

export default function Banner() {
  return (
    <div className={styles.banner}>
      <img
        src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=80"
        alt="Venue banner"
        className={styles.bannerImage}
      />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.title}>where every event finds its venue</h1>
        <p className={styles.subtitle}>
          ค้นหาและจองสถานที่จัดเลี้ยงที่สมบูรณ์แบบสำหรับทุกโอกาส
        </p>
      </div>
    </div>
  );
}
