import Image from "next/image";
import styles from "./minimal.module.css";

export default function OrganizationBadge({ logo, initials }: { logo?: string; initials: string }) {
  return (
    <span className={styles.badge} aria-hidden="true">
      {logo ? <Image src={logo} alt="" width={48} height={48} /> : <span>{initials}</span>}
    </span>
  );
}
