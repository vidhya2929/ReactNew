import logo from './logo.svg';
import './App.css';
import Greet from './components/Greet';  //omit the .js extension
import Header from './components/Header';
// import MyComponent from'./components/Greet';       //Component name must start with a capital letter in JSX.
function App() {
  return (
    <div className="App">
      {/* Custom html tag */}
     {/* <Greet/>  If no content use self closing tag */}
     {/* <MyComponent/> */}
     <Header/>
    </div>
  );
}  
export default App;
 