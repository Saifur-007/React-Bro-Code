import PropTypes from 'prop-types'

export default function Student({
    name = "Guest",
    age = 0,
    isStudent = false,
}){
    return(
        <div className="studnet">
            <p>Name : {name}</p>
            <p>Age : {age}</p>
            <p>Student : {isStudent ? "Yes" : "No"}</p>
        </div>
    )
}

Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}