
function generateMeals(categoryName, baseMeals) {
    const meals = [];
    for (let calories = 1500; calories <= 2500; calories += 50) {
        const index = (calories - 1500) / 50 % baseMeals.length;
        const base = baseMeals[index];
        meals.push({
            breakfast: `${base.breakfast} (${calories - 1000} cal version)`,
            lunch: `${base.lunch} (${calories - 900} cal version)`,
            dinner: `${base.dinner} (${calories - 800} cal version)`,
            calories
        });
    }
    return meals;
}

const mealDatabase = {
    balanced: [
        { breakfast: "Oatmeal with Berries", lunch: "Grilled Chicken Salad", dinner: "Salmon with Quinoa", calories: 1850 },
        { breakfast: "Greek Yogurt Parfait", lunch: "Turkey Sandwich", dinner: "Vegetable Stir Fry", calories: 1750 },
        ...generateMeals("balanced", [
            { breakfast: "Greek Yogurt Parfait", lunch: "Turkey Sandwich", dinner: "Vegetable Stir Fry" },
            { breakfast: "Oatmeal with Berries", lunch: "Grilled Chicken Salad", dinner: "Salmon with Quinoa" },
            { breakfast: "Scrambled Eggs & Toast", lunch: "Chicken Wrap", dinner: "Pasta with Veggies" }
        ])
    ],
    keto: [
        { breakfast: "Avocado Eggs", lunch: "Bacon Spinach Salad", dinner: "Steak with Asparagus", calories: 1650 },
        { breakfast: "Bulletproof Coffee", lunch: "Chicken Caesar (no croutons)", dinner: "Zucchini Noodles Alfredo", calories: 1550 },
        ...generateMeals("keto", [
            { breakfast: "Avocado Eggs", lunch: "Bacon Spinach Salad", dinner: "Steak with Asparagus" },
            { breakfast: "Bulletproof Coffee", lunch: "Chicken Caesar (no croutons)", dinner: "Zucchini Noodles Alfredo" },
            { breakfast: "Keto Pancakes", lunch: "Tuna Lettuce Wraps", dinner: "Grilled Chicken Thighs" }
        ])
    ],
    vegetarian: [
        { breakfast: "Smoothie Bowl", lunch: "Falafel Wrap", dinner: "Eggplant Parmesan", calories: 1950 },
        { breakfast: "Chia Pudding", lunch: "Lentil Soup", dinner: "Mushroom Risotto", calories: 1850 },
        ...generateMeals("vegetarian", [
            { breakfast: "Smoothie Bowl", lunch: "Falafel Wrap", dinner: "Eggplant Parmesan" },
            { breakfast: "Chia Pudding", lunch: "Lentil Soup", dinner: "Mushroom Risotto" },
            { breakfast: "Avocado Toast", lunch: "Black Bean Salad", dinner: "Stuffed Peppers" }
        ])
    ],
    vegan: [
        { breakfast: "Tofu Scramble", lunch: "Buddha Bowl", dinner: "Chickpea Curry", calories: 1800 },
        { breakfast: "Overnight Oats", lunch: "Vegan Burger", dinner: "Stuffed Bell Peppers", calories: 1700 },
        ...generateMeals("vegan", [
            { breakfast: "Tofu Scramble", lunch: "Buddha Bowl", dinner: "Chickpea Curry" },
            { breakfast: "Overnight Oats", lunch: "Vegan Burger", dinner: "Stuffed Bell Peppers" },
            { breakfast: "Almond Milk Smoothie", lunch: "Quinoa Salad", dinner: "Sweet Potato Chili" }
        ])
    ]
};


function generateMealPlan() {
    document.getElementById('loading').style.display = 'block';
    document.getElementById('mealPlanResults').style.display = 'none';

    setTimeout(() => {
        const dietType = document.getElementById('dietType').value;
        const meals = mealDatabase[dietType];
        const targetCalories = parseInt(document.getElementById('calorieTarget').value);
        const filteredMeals = meals.filter(meal => meal.calories === targetCalories);

        if (filteredMeals.length === 0) {
            alert(`No exact match found for ${targetCalories} calories. Showing closest available plan.`);
            filteredMeals.push(...meals.sort((a, b) => Math.abs(a.calories - targetCalories) - Math.abs(b.calories - targetCalories)).slice(0, 1));
        }

        const randomMeal = filteredMeals[Math.floor(Math.random() * filteredMeals.length)];


        const tableBody = document.querySelector('#mealTable tbody');
        tableBody.innerHTML = `
      <tr>
        <td>Day 1</td>
        <td>${randomMeal.breakfast}</td>
        <td>${randomMeal.lunch}</td>
        <td>${randomMeal.dinner}</td>
        <td>${randomMeal.calories}</td>
      </tr>
    `;

        // Example static grocery list
        document.getElementById('groceryList').innerHTML = `
      <ul>
        <li>Produce: Avocados (3), Spinach (200g)</li>
        <li>Proteins: Chicken Breast (500g), Eggs (12)</li>
        <li>Pantry: Quinoa (400g), Olive Oil (1 bottle)</li>
      </ul>
      <button onclick="downloadGroceryList()">Download PDF</button>
    `;

        document.getElementById('loading').style.display = 'none';
        document.getElementById('mealPlanResults').style.display = 'block';
    }, 1200);
}

function downloadGroceryList() {
    alert('Grocery list PDF generation would connect to Firebase here');
}

function submitFeedback() {
    alert('Feedback submission would connect to backend here');
}
