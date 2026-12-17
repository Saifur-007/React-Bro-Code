import FavoriteButton from  "./FavoriteButton"
import Greeting from "./Greeting"
import Counter from "./Counter"
import DiceRoller from "./DiceRoller"
import ColorPicker from "./ColorPicker"
import Button01 from "./Button01/Button01"
import Student from "./Student"

function App() {
  return(
    <>
      <Student name = "Saif" age = {25} isStudent={true}/>
      <Student name = "alu" age = {15} isStudent={false}/>
      <Student/>
    </>
  )
}

export default App
