// Requirements ==>> node and a text editor
// Creating a new React project using Create React App
// create React App =>  Command Line Interface Tool -> allows to quickly create and run React Applications with no configuration.
// First method of Create React App -> npx
// (1)  Terminal -> npx create-react-app (name of the project) hello-world 
// (2)  To run the application -> navigate inside the project folder
// (3)  Run -> npm start 

// 'npx' is an 'npm package runner' which get installed when we install 'node'

// Second method of Create React   -> npm
// Install the create React app package globally and use the package to generate projects    
// Command for Installing Globally -;
// npm install create-react-app -g
// create-react-app  <project_name>  //needs to be constantly updated

// Vite App
// 1) npm create vite@latest
// cd vite-project(project-name)
//   npm install
//   npm run dev 



// STRUCTURE OF A GENERATED PROJECT
// Package.json => It contains the dependencies and the scripts required for the project.
// Node modules =>All the dependencies are installed here (generated when the create-react-app command or npm install command is run)
// Public Folder => 3 files =>1) manifest.json(concerned with progressive web apps)
//                            2) index.html (only html file in the project,& not going to make any changes except some changes in the head tag.)
//                               [Most IM top=level file].
//                               Have 1 div tag with the id="root" at runtime.(react take this and responsible for the UI)
// src Folder => work with it during development
// index.js =>specify the root component(which is app component) & DOM component which is controlled by react
// App.js => responsible for the HTML displayed in the browser. main component of the application



// FUNCTIONAL COMPONENT 
// JavaScript Functions that accept an object of props(properties) as an argument and return a React element(JSX).
// No 'this' keyword
// // create components folder in src
// Any component we make , make sure to import it
// For component file name convention we use Pascal case
// In the file  => import React


// 1)Greet.js
// export the Greet function from the Greet.js  =>
  // export default allow us to import the component with any name.
// Import it in App.js
// Include it in the App component
// eg: 
import React from 'react';
const Greeting = (props) => {
  return (
    <h1>Hello, {props.name}!</h1>
  );
};
export default Greeting;


// 2)

function Welcome(){
  return <h1>Hello, React!</h1>;
}
// export default Welcome;

// Props are used to pass data from a parent component to a child component.

// RETURNING JSX from a Component
// JSX => HTML - like syntax inside JavaScript
// JSX elements can have attributes 




function App(){
  const name = "Harry";
  return(
    <div>
      <h2>Welcome, {name}!</h2>
      <P>This is my first React App</P>
      <button type= "button" className='primary'>CLick Me!</button>
    </div>
  );
}






// Importing and using components
// Greet.js
