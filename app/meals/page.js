import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meal-grid";
export default function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Delcious Meals, created{" "}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>Choose your favorite recipes and Cook it yourself!</p>
        <p className={classes.cta}>
          <Link href="/meals/share">Share your Favorite recipe</Link>
        </p>
      </header>
      <main className={classes.main}>\
      <MealsGrid meals={[]} />
      </main>
    </>
  );
}
