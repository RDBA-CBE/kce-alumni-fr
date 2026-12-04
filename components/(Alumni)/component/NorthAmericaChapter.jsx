import Image from "next/image";
import styles from "./CBEChapters.module.scss";

const initialData = [
  {
    id: 1,
    designation: "PRESIDENT",
    name: "DHYANESWARAN SETHUMATHAVAN",
    tenure: "ECE (BATCH: 2000-2004)",
    role: "Senior Application Engineering Technical Lead",
    organization: "Vanguard, USA",
    image: "/images/alumnimem/north-america/Dhyaneswaran-Sethumathavan.webp",
  },
  {
    id: 2,
    designation: "VICE PRESIDENT",
    name: "SRIKARTHICK VIJAYAKUMAR",
    tenure: "MECH (BATCH: 2001-2005)",
    role: "Senior Executive Director",
    organization: "J. P. Morgan Chase, USA",
    image: "/images/alumnimem/north-america/SriKarthick-Vijayakumar.webp",
  },
  {
    id: 3,
    designation: "GENERAL SECRETARY",
    name: "SIVAKUMAR ARUCHAMY",
    tenure: "IT (BATCH: 2007-2011)",
    role: "Principal Platform Software Engineer",
    organization: "Oracle, Seattle, USA",
    image: "/images/alumnimem/north-america/Sivakumar-Aruchamy.webp",
  },
  {
    id: 4,
    designation: "JOINT SECRETARY",
    name: "KONESHWARAN KANAGARAJ",
    tenure: "ETE (BATCH: 2011-2015)",
    role: "Application Development Specialist",
    organization: "Accenture, Canada",
    image: "/images/alumnimem/north-america/Koneshwaran-Kanagaraj.webp",
  },
];

const NorthAmericaChapter = () => (
  <section className={styles.section}>
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>
            Meet the alumni serving the North America Chapter and its community.
          </h1>
        </div>
      </header>

      <div className={styles.grid} aria-label="North America Chapter office bearers">
        {initialData.map((member) => {
          return (
            <article className={styles.card} key={member.id}>
              <div className={styles.photo}>
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.designation}`}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                  className={styles.photoImage}
                />
                <span className={styles.position}>
                  {member.designation}
                </span>
                <span className={styles.cardNumber}>
                  {String(member.id).padStart(2, "0")}
                </span>
              </div>

              <div className={styles.cardContent}>
                <h2 className={styles.name}>{member.name}</h2>
                <p className={styles.batch}>{member.tenure}</p>

                <div className={styles.details}>
                  {member.role && (
                    <div className={styles.detail}>
                      <span className={styles.detailLabel}>Role</span>
                      <span className={styles.detailValue}>{member.role}</span>
                    </div>
                  )}
                  <div className={styles.detail}>
                    <span className={styles.detailLabel}>Organization</span>
                    <span className={styles.detailValue}>
                      {member.organization}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default NorthAmericaChapter;
