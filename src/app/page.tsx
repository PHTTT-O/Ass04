import Image from "next/image";
import styles from "./page.module.css";
import Banner from "@/components/Banner";
import Card from "@/components/Card";

export default function Home() {
  return (
    <div>
      <Banner />
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <Card imgSrc="bloom.jpg" venueName="The Bloom Pavilion" />
        <Card imgSrc="sparkspace.jpg" venueName="Spark Space" />
        <Card imgSrc="grandtable.jpg" venueName="The Grand Table" />

      </div>
    </div>
  );
}
