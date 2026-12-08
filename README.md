# A5
## Authors
Names: Daniel Ho Kim

Emails: danihk15@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?

I used Ionic and Angular to make my mobile application (Whats in my Fridge). In addition, I used TypeScript, HTML, and SCSS to implement the functionality and design. I also used Capacitor Preferences to save recipes to the user's device. 

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

To run my app, Node.js(Version of 24.15.0 and later version) and npm should be installed. If these are installed and cloned the repository, open the terminal and navigate to the Whats-in-my-fridge folder. 

Instruction:
cd Whats-in-my-fridge
npm install
npx ionic serve

After this, the application will automatically open in the browser. All the packages are included in package.json so no other setup is required.


3. How long, in hours, did it take you to complete this assignment?

It took approximately 20 hours to complete this assignment.

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

TheMealDB API: https://www.themealdb.com/
This is the public API that I used for my project.

ChatGPT: https://chatgpt.com/
I received help with additional implementation details, such as handling API responses using .subscribe(), storing recipe data using JSON.stringify() and JSON.parse(), and refreshing saved recipes using ionViewWillEnter(). I also used ChatGPT to debug API connection, unit testing, and ESLint errors.
Example queries:
"How can I extract and organize recipe information from the API response?"
"How can I store and retrieve multiple recipe objects in JSON format?"
"How can I automatically refresh stored data whenever a user returns to a specific page?"


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

I talked with my friends in LikeLion coding club friends to get feedback about this application. Everyone needed this type of application because people who live off campus always take so long time which food to cook.  

## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

12/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

I used a forest green (#234d36) and cream (#f8f5eb) color to create a warm and food feeling that matches the theme of a cooking application. I used the Georgia font for headings and recipe titles to give the app a cooking book appearance. I also customized the border radius, padding, spacing, button colors, and recipe card layouts to make the application look cleaner and more consistent than the default Ionic components.

### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

I created two re-usable components: Recipe card and Navigation. Recipe Card component is used on Home, Explore, and Saved pages to show recipes, food images, and names. The Navigation component is also used in Home, Explore, and Saved page to provide consistent navigation throughout the app. 

9. pages.

My application have four pages: Home, Explore, Saved, and Recipe Detail. The Home page show user to find recipes based on ingredient they already have by searching. It also label the common ingredients that is used in the household. The Explore page allows users to search for recipes by name. It also label categories such as Chicken, Beef, Seafood, etc. to make users to easily find category food. The Recipe Detail page shows which ingredients are needed to make the food, food image, and cooking instructions. Finally Saved page allows users to view the saved recipes. 

10. interactive feature(s).

Users can search for recipes by ingredient, recipe name, or category and select a recipe to view more information. On the Recipe Detail page, users can check ingredients as they prepare them, and a progress bar updates based on the number of checked ingredients. Users can also save their favorite recipes and remove them from the Saved page.

### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

My application implements two advanced features: public API integration and local data storage. I used TheMealDB API to retrieve recipe data based on ingredients, recipe names, categories, and recipe IDs. Instead of displaying hard-coded recipes, the application allows users to search for actual recipes and view detailed information, including images, ingredients, measurements, and cooking instructions. I also used Capacitor Preferences to store multiple saved recipes in JSON format so that users can access their favorite recipes even after refreshing or reopening the application. These features meaningfully improve the user experience because users can easily find recipes based on ingredients they already have at home, discover new meals, and keep their favorite recipes for future use without having to search for them again.

### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

My application demonstrates two design principles: good mobile design and responsive design. I prioritized mobile design because users are likely to use this application on their phones while checking ingredients in their fridge or preparing meals in the kitchen. To make the application easy to use, I designed large buttons, clear navigation icons, simple page layouts, and an interactive ingredient checklist. I also placed the navigation bar at the bottom of the main pages so users can easily switch between pages. Additionally, I applied responsive design because users may access recipes on different devices, including smartphones, tablets, and computers. I used CSS media queries and flexible grid layouts to adjust the number of recipe cards displayed in each row depending on the screen size. These design choices help users navigate the application and read recipe information comfortably on different devices.
