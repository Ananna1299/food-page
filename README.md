Project Name: Food

Project Description: This project is a recipe sharing website where users can browse, add, update and delete recipes using data from the DummyJSON API.

In the landing page there is a navbar which contains the logo and the add recipe button. Then, a banner section. After that,  about us section which provides a short description about the website. Additionally, The landing page displays a list of recipes in card format. Each card shows the recipe image, name, up to three ingredients, cooking time, and a View Details option.Lastly, a footer. 

Clicking on the "view details" button users can see the full description about that particular recipe.There are three buttons in this page- Go back, Update Info and Delete. Go back button helps the user to move to the previous page. Update Info button opens a modal and the modal contains a form. the form is prefilled with the existing info of that recipe.User can update the info by submitting the form. The delete button is used for to remove that recipe.

Add recipe page contains a form. User can add new recipe by entering the recipe name, ingredients, instructions, cooking time, and image. 

Tech Stack Used:
React, Tailwind CSS, daisy UI, React Router, React Hook Form, React Icons, SweetAlert2

Install Dependencies:
1. Install node.js and npm 
2. Open your project folder in a terminal.
3. npm install react, tailwind, daisy ui, react-router, react-hook-form, react-icons,  SweetAlert2.

Run the Project Locally: npm run dev

Add behavior: 
1. Users can fill a form with recipe name, ingredients, instructions, cooking time, and image.

2. On submission, the recipe appears in the list.

3. Since DummyJSON doesn’t persist data, a sweet alert popup confirms the action.

Update Behavior:
1. Users can edit an existing recipe using a form, prefilled with current data.
2. After saving, the updated recipe is shown in the UI.
3. a sweet alert popup confirms the action.

Delete Behavior:
1. Users can remove a recipe by clicking the Delete button.
2. The recipe disappears from the list immediately.
3. a sweet alert popup confirms the action.

