export default function UserGreeting(props){

    const welcomeMessage = <h2 className="welcome-massage">Welcome {props.userName} </h2>;
    const loginPrompt = <h2 className="login-prompt">Please log in to continue</h2>;
    
    return(
        props.isLoggedIn ? welcomeMessage : loginPrompt
    )
}