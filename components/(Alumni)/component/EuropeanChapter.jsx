import Image from "next/image";
import styles from "./CBEChapters.module.scss";

const initialData = [
  {
    id: 1,
    designation: "PRESIDENT",
    name: "FRAN V R JEBIN",
    tenure: "ECE (BATCH: 2000-2004)",
    role: "Technical Project Manager",
    organization: "Hilite International, Germany",
    image: "/images/alumnimem/european/Fran V R Jebin.webp",
  },
  {
    id: 2,
    designation: "VICE PRESIDENT",
    name: "SHANAWAZ THABREZ KHADIR",
    tenure: "MECH (BATCH: 2001-2005)",
    role: "Assistant Vice President",
    organization: "Deutsche Bank AG, Germany",
    image: "/images/alumnimem/european/Shanawaz Thabrez Khadir.webp",
  },
  {
    id: 3,
    designation: "GENERAL SECRETARY",
    name: "KARTHIK PRAVEEN KUMAR PUSHPARAJ",
    tenure: "EEE (BATCH: 2008-2012)",
    role: "Founder & CEO",
    organization: "STARK- Up GmbH, Germany",
    image: "/images/alumnimem/european/Karthik Praveen kumar Pushparaj.webp",
  },
  {
    id: 4,
    designation: "JOINT SECRETARY",
    name: "RENY PALLAN",
    tenure: "MECH (BATCH: 2004-2008)",
    role: "Manager CRM Systems",
    organization: "Mazda Motor Europe, Germany",
    image: "/images/alumnimem/european/Reny Pallan.webp",
  },
  {
    id: 5,
    designation: "TREASURER",
    name: "ARJUN ALI",
    tenure: "MECH (BATCH: 2015-2019)",
    role: "Project Manager",
    organization: "Infineon Technologies Employed by Kelington Engineering Germany Gmbh, Germany",
    image: "/images/alumnimem/european/Arjun Ali.webp",
  },
];

const EuropeanChapter = () => (
  <section className={styles.section}>
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          Meet the alumni serving the European Chapter and its community.
        </h1>
      </header>

      <div className={styles.grid} aria-label="European Chapter office bearers">
        {initialData.map((member) => (
          <article className={styles.card} key={member.id}>
            <div className={styles.photo}>
              <Image
                src={member.image}
                alt={`${member.name}, ${member.designation}`}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                className={styles.photoImage}
              />
              <span className={styles.position}>{member.designation}</span>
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
        ))}
      </div>
    </div>
  </section>
);

export default EuropeanChapter;
