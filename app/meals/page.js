import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meal-grid";
import { getMeals } from "@/lib/meal";
import { Suspense } from "react";

async function Meals(){
  const meals = await getMeals();
  
  return <MealsGrid meals={meals} />
}

export default async function MealsPage() {
  const meals = await getMeals();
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
      <Suspense fallback={<p className={classes.loading}>Fetching meals...</p>}>
      <Meals />
      </Suspense>
      </main>
    </>
  );
}
