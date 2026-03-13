import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, UtensilsCrossed, Sparkles, Coffee, Sun, Sunset, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const mealIcons = {
  breakfast: Coffee,
  lunch: Sun,
  snack: Sunset,
  dinner: Moon,
};

export default function MealPlanner() {

  const [calories, setCalories] = useState("2000");
  const [diet, setDiet] = useState("vegetarian");
  const [loading, setLoading] = useState(false);
  const [mealPlan, setMealPlan] = useState(null);

  const generateMealPlan = () => {

    setLoading(true);

    const plans = {
      vegetarian: [
        { type: "breakfast", name: "Oatmeal & Fruits", description: "Oats with banana and almonds", calories: 350, nutrients: "Fiber, Potassium" },
        { type: "lunch", name: "Veg Brown Rice Bowl", description: "Brown rice with mixed vegetables and dal", calories: 550, nutrients: "Protein, Fiber" },
        { type: "snack", name: "Fruit Yogurt", description: "Low fat yogurt with berries", calories: 200, nutrients: "Calcium, Vitamins" },
        { type: "dinner", name: "Paneer Salad", description: "Paneer cubes with salad and olive oil", calories: 450, nutrients: "Protein, Healthy fats" }
      ],

      "non-vegetarian": [
        { type: "breakfast", name: "Egg Toast", description: "Boiled eggs with whole grain toast", calories: 400, nutrients: "Protein, B12" },
        { type: "lunch", name: "Grilled Chicken Rice", description: "Chicken breast with brown rice", calories: 600, nutrients: "Protein, Iron" },
        { type: "snack", name: "Protein Shake", description: "Milk with whey protein", calories: 250, nutrients: "Protein" },
        { type: "dinner", name: "Fish & Veggies", description: "Grilled fish with steamed vegetables", calories: 450, nutrients: "Omega-3, Vitamins" }
      ],

      vegan: [
        { type: "breakfast", name: "Avocado Toast", description: "Whole grain toast with avocado", calories: 350, nutrients: "Healthy fats" },
        { type: "lunch", name: "Quinoa Bowl", description: "Quinoa with roasted vegetables", calories: 500, nutrients: "Plant protein" },
        { type: "snack", name: "Nuts Mix", description: "Almonds, walnuts and raisins", calories: 200, nutrients: "Healthy fats" },
        { type: "dinner", name: "Tofu Stir Fry", description: "Tofu with vegetables and soy sauce", calories: 450, nutrients: "Protein, Iron" }
      ]
    };

    const selectedMeals = plans[diet] || plans.vegetarian;

    const totalCalories = selectedMeals.reduce((sum, m) => sum + m.calories, 0);

    const result = {
      meals: selectedMeals,
      total_calories: totalCalories,
      health_tip: "Drink plenty of water and include vegetables in every meal."
    };

    setTimeout(() => {
      setMealPlan(result);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-8">

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-3xl font-bold text-slate-900">AI Meal Planner</h1>
        <p className="text-slate-500">Generate a healthy daily meal plan</p>
      </motion.div>

      <div className="bg-white rounded-xl border p-6">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div>
            <Label>Calories</Label>
            <Input
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              type="number"
            />
          </div>

          <div>
            <Label>Diet</Label>
            <Select value={diet} onValueChange={setDiet}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                <SelectItem value="vegan">Vegan</SelectItem>
              </SelectContent>

            </Select>
          </div>

          <Button onClick={generateMealPlan} disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            Generate Plan
          </Button>

        </div>

      </div>

      <AnimatePresence>

        {mealPlan && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {mealPlan.meals.map((meal, i) => {

              const IconComp = mealIcons[meal.type] || UtensilsCrossed;

              return (
                <div key={i} className="bg-white border rounded-xl p-5">

                  <div className="flex items-center gap-2 mb-3">
                    <IconComp className="w-5 h-5 text-teal-600" />
                    <h3 className="font-semibold">{meal.name}</h3>
                    <span className="ml-auto text-sm text-teal-600">{meal.calories} kcal</span>
                  </div>

                  <p className="text-sm text-slate-600">{meal.description}</p>

                  <p className="text-xs text-slate-400 mt-2">{meal.nutrients}</p>

                </div>
              );
            })}

          </div>
        )}

      </AnimatePresence>

      {!mealPlan && !loading && (
        <div className="text-center py-16 text-slate-400">
          <UtensilsCrossed className="mx-auto mb-4 w-10 h-10" />
          Generate your personalized meal plan
        </div>
      )}

    </div>
  );
}