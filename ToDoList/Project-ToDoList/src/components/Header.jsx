import '../App.css'
import Button from './Button'

const Header = () => {

    return (
        <div className="Header" >
            <h1>Task App</h1>
          <Button  color={"green"} text={"Add"} onClick={"onClick"}  />
          {/* <Button  color={"red"} text={"Delete"} onClick={"onClick"}  /> */}
     
        </div>
    )
}
export default Header

