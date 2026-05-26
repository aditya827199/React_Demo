# React Product Store

A beginner friendly React and TypeScript learning project that teaches core concepts through a working product store application.

## What is this project?

This is an educational React application built with TypeScript and Vite. It shows how to build interactive user interfaces using React components, manage state, and pass data between components using props. You can add products to a cart and see the cart count update in real time.

## What will you learn?

This project covers important React concepts that every developer should know:

**React Basics**
Learn how React works by seeing a parent component (App) manage state and pass data down to child components (Header, ProductCard, Footer). Watch how the UI updates automatically when state changes.

**Components and Reusability**
The ProductCard component is used three times with different product data. This shows how you can write a component once and reuse it many times. This is what makes React powerful and keeps your code clean.

**Props and Data Flow**
Props are like function arguments. Data flows from parent to child. Props are read only, which means child components cannot modify them. This makes your components predictable and easier to debug.

**Props Flow Down Only**
The App component creates the cart count and passes it to the Header component. The Header component displays it but cannot change it. Data always flows down from parent to child, never sideways.

**Read Only Inside Child**
When a child component receives props, it can read and display them but cannot modify them. This prevents accidentally breaking your application.

**Callbacks Communicate Up**
While data flows down, communication flows up through callbacks. When you click the "Add To Cart" button, the ProductCard calls a function that was passed down from App. This function then updates the cart count in the parent.

**TypeScript for Safety**
Every component has TypeScript types defined for its props. This catches errors before your code runs and makes your code self documenting.

**Styling with CSS**
Learn how to structure CSS for components. The styles include flexbox layouts for product cards and responsive design basics.

## Project Structure

Here is how the files are organized:

```
src/
  main.tsx                 The entry point where React starts
  App.tsx                  The main component that manages state
  styles.css               All the styling for the application
  vite-env.d.ts            TypeScript configuration for Vite
  
  components/
    Header.tsx             Shows the store title and cart count
    ProductCard.tsx        Displays individual products with add to cart button
    Footer.tsx             Simple footer component
  
  components.tsx           Learning guide showing reusability, isolation, composability
  props-flow.tsx           Learning guide showing how props flow and callbacks work
```

## Getting Started

### What you need

Make sure you have Node.js installed on your computer. You can download it from nodejs.org.

### Installation

Clone this repository or navigate to the project folder and run:

```bash
npm install
```

This downloads all the libraries your project needs.

### Running the project

Start the development server:

```bash
npm run dev
```

Open your browser and go to http://localhost:5173. You should see the React Product Store with three products. Click "Add To Cart" to see the cart count increase.

### Building for production

When you are ready to share your project:

```bash
npm run build
```

This creates an optimized version in the dist folder that is much smaller and faster.

## How to use this for learning

### Step 1: Understand the main flow

Open App.tsx and read the comments. See how it manages cartCount state and passes it to Header and ProductCard.

### Step 2: Learn about reusability

Notice how ProductCard is used three times in App.tsx. Each time it gets different props (title, price, inStock) but the same component code works for all three.

### Step 3: Study the learning files

Open components.tsx to see examples of reusability, isolation, composability, and maintainability with code comments explaining each.

Open props-flow.tsx to see clear examples of flow down only, read only props, and callbacks with detailed explanations.

### Step 4: Make changes

Try changing the product names or prices in App.tsx. Try adding a new product. Watch how React updates the UI instantly.

Try modifying the styles in styles.css to change colors or layouts.

## The technology stack

This project uses:

**React 18** The JavaScript library for building user interfaces

**TypeScript** A language that adds safety to JavaScript by checking types

**Vite** A fast build tool that makes development quick and enjoyable

**CSS** Basic styling with flexbox layouts

## Key concepts in code

**State Management**
The App component uses useState to create and manage cartCount. When you call setCartCount, React automatically re renders the component to show the new value.

**Component Props**
Each component has a type definition like HeaderProps or ProductCardProps that describes what props it accepts. TypeScript checks that you pass the right data.

**Event Handling**
The ProductCard component listens for click events with onClick. When clicked, it calls the onAddToCart function that was passed from the parent.

**Conditional Rendering**
The ProductCard shows "Available" or "Out Of Stock" based on the inStock prop. The button is disabled if the product is out of stock.

**Component Composition**
The App component composes three different components to build the complete user interface. This is how you build complex applications from simple pieces.

## Common questions

**Why does my component need TypeScript types?**
TypeScript catches errors before your code runs. If you pass the wrong type of data to a component, you find out immediately instead of later when a user encounters a bug.

**Why can't child components modify props?**
If child components could modify props, your data would come from many places making it hard to understand what is happening. By making props read only, all data changes happen in one place (the parent).

**Why use callbacks instead of letting child components change parent state directly?**
Callbacks make parent child relationships clear and predictable. The parent decides what happens when you click a button, not the child component.

**How is this different from plain JavaScript?**
React makes it easy to update the UI when data changes. You describe what the UI should look like for each state, and React handles updating the actual HTML.

## Next steps for learning

Once you understand this project, you can learn about:

Hooks like useEffect for side effects and useContext for passing data through many levels

Custom hooks to reuse logic between components

Forms and handling user input with controlled components

Calling APIs to fetch data from servers

Routing to create multi page applications

## License

This project is open source and available for learning and teaching purposes.

## Questions or feedback?

Feel free to modify this project and experiment. The best way to learn React is by doing. Try breaking things and fixing them. Try adding new features. The more you practice, the better you will get.

Happy learning!
