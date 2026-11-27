### Exercise 1

**Question: Your project now has two package.json files: one for the API and one for the client. Why? What would go wrong if you installed React in the API's package.json ?**

**Answer:**
Its two package.json files because normally you have two folders, frontend/backend or client/server. Each application needs its own dependencies en versions and tools for the project to work and if i only would have one package.json in the root-folder with no backend-folder, it would be really messy with the dependencies and all of it. 

**Question: What does Vite do for you while you run npm run dev ? Try changing a text in App.tsx and saving. What happens in the browser?**

**Answer:**
when typing npm run dev, Vite starts the development server that compiles TS and JSX so if I make a change in App.tsx it will update automatically in the browser. 

### Exercise 2

**Question: In your own words: what is CORS, and why did the browser block the request? Why did the same request work fine in Postman?**

**Answer:**
CORS stands for Cross Origin Resource Sharing and is a security tool for the browser to redirect a website from another origin/port. This makes it possible for different websites/ports to get the data from another origin/port.

The browser blocket the request because it was from another port.
And it works in Insomnia because its not a browser that need to follow the CORS rules.

**Question: Why do we write origin: "http://localhost:5173" instead of allowing every origin? What would you have to change when the frontend is put online?**

**Answer:**
By typing strictly "http://localhost:5173" we only allow this port to do cross origin requests to our API from the users browser. Its better security than to allow different sites to make requests from tex cookies or sessions. When the website is deployed we need to update the new accepted URL and maybe even with a env.

### Exercise 3

**Question: Why does React need a key on every item in a list? Why is book.id a better key than the index, especially once you can delete books?**

**Answer:**
React uses key on list items for tracking which element were added, updated or deleted. Its easy for React to update DOM, and its easier not to re-rendering or mix the items. book.id is a better key than and array index that can change under time if a book is deleted or so.. By using the database ID, the key become unique the whole time it exists.


**Question: Explain in your own words what useState and useEffect do in this component. What would happen if you removed the empty array [] from useEffect ?**

**Answer:**
useState stores the reactive state values for books and authors, and gives the set functions setBooks and setAuthors that alarms React to update the state variable book or author with the new data.
You need a dependency array in useEffect that sets the rules for re-rendering. If you delete the dependency, the effect would be an infinite loop. 

### Exercise 4

**Question: What does event.preventDefault() do? Remove it and test. What happens, and why?**

**Answer:**
event.preventDefault() stops the browser from reloading. It stops the browsers default form submission behavior, which is to send a standard HTTP request and reload the page.

**Question: Why does the dropdown use the author's id as value and not the name? What could go wrong if the user typed the author_id by hand?**

**Answer:**
Select-tag uses author.id as its value because the database links books to authors via the foreign key author_id.
If a user typed author_id by hand instead, they could easily enter a non-existent ID and cause a foreign key error or 400/500 error.

**Question: Your book rules now live in two places: src/schemas.ts in the API and client/src/schemas.ts in the client. What could go wrong when someone changes one and forgets the other? Can you think of a way to keep them in one place?**

**Answer:**
I dont have src/schemas.ts in backend/server/API ? 

### Exercise 5

**Question: Explain what books.filter((book) => book.id !== id) does, step by step. Why do we make a new array instead of removing the book from the old one?**

**Answer:**
.filter() loops through every book in the current books array.
For each book, it checks the condition book.id !== id.
If the books id doesnt match the id being deleted, the book is kept true. If it match, it is left out false.
.filter() returns a new array containing all remaining books except the deleted one.

Its easier to create a new array than mutating an already existing array in react.

**Question: What happened when you deleted a book with a loan, and why? What should the user see on the page in that case?**

**Answer:**
At first the confirm.window with "are you sure..." and then the message "Cannot delete book because it is associated with active loans." with an error 400 in DevTools network.

### Exercise 6

**Question: What's the difference between PUT and PATCH ? What happens with PUT if the client forgets to send genre ? And with PATCH ?**

**Answer:**
PUT updates the full resource representation with the sent data.
PATCH updates only the fields included in the request.
If any field is missing in PUT, it will come a error message that the field is required.
And that year must be at least 1000 and cannot be a future year.

**Question: Why does the edit form fit PUT better than PATCH ? Can you think of a button on the page where PATCH would fit better?**

**Answer:**
The Edit form fits PUT best because the form is self-submitting an all the required fields are full.
If a book had like available or not, it would be better with PATCH.

