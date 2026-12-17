import FavoriteButton from  "./FavoriteButton"
import Greeting from "./Greeting"
import Counter from "./Counter"
import DiceRoller from "./DiceRoller"
import ColorPicker from "./ColorPicker"
import Button01 from "./Button01/Button01"
import Student from "./Student"
import UserGreeting from "./UserGreeting"

export default function App() {
  return(
    <>
      <UserGreeting isLoggedIn={false} userName="Saif"/>
    </>
  )
}