import AmazonProductTab from "./AmazonProductTab";
import ClickEvent from "./ClickEvent";
import NonClickEvent from "./NonClickEvent";
// import Card from './TitleTab'

// import './App.css'
// import Message from "./Message";
// function App() {
//   return (
//     <>
// <Message message="gabber" textcolor="red"/>
//   <Card/>
//   <Message message="gosha" textcolor="green"/>
//     </>
//   )
// }
// export default App

function App(){
  return(<>
    <AmazonProductTab/>

    <ClickEvent/>
    <NonClickEvent/>
    </>
  );
}
export default App 
