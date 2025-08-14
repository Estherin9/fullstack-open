
const Header = (props) => {
  console.log(props)
  
  return (
    <div>
      <h1>{props.course}</h1>
    </div>
  )
}



const Part = (props) => {
  console.log(props)
  return (
    <p>
      {props.name} {props.exercises}
    </p>
  )
}

const Content = (props) => {
  console.log(props)
  
  return (
    <div>
      <Part name = {props.parts[0].name} exercises = {props.parts[0].exercises} />
      <Part name = {props.parts[1].name} exercises = {props.parts[1].exercises} />
      <Part name = {props.parts[2].name} exercises = {props.parts[2].exercises} />
    </div>
  )
}


const Total = (props) => {
  console.log(props)
  
  return (
    <div>
      <p>Number of exercises {props.parts[0].exercises + props.parts[1].exercises + props.parts[2].exercises}</p>
    </div>
  )
}



const App = () => {
  const course = { 

  name:'Half Stack application development',
  
   parts: [
    { name: 'Fundamentals of React', exercises: 10 },
    { name: 'Using props to pass data', exercises: 7 },
    { name: 'State of a component', exercises: 14 }
  
  ]
}

  return (
    <div>
      <Header course ={course.name} />
      
      <Content parts = {course.parts} />
       
      <Total parts ={course.parts} />
      
    </div>
  );
};
export default App


{/*
const Hello = ({ name, age }) => {
  const bornYear = () => new Date().getFullYear() - age
  
  return (
    <div>
      <p>
        Hello {name}, you are {age} years old
      </p>
      <p>So you were probably born in {bornYear()} </p>  
    </div>
  )
}

const App = () => {
  const name = 'Peter'
  const age = 10

  return (
    <div>
      <h1>Greetings</h1>
      <Hello name="Maya" age={26 + 10} />
      <Hello name={name} age={age} />
    </div>
  )
}
export default App
 **/}

{/*
const Display= ({counter}) => <div>{counter}</div>
  
    


const Button =  ({onClick,text}) => <button onClick={onClick}>
      {text}
    </button>




 import { useState } from 'react'
const App = () => {
  const [ counter, setCounter ] = useState(0)
  console.log('rendering with counter value', counter)


  const increaseByOne = () => {
   console.log('increasing, value before', counter)
    setCounter(counter + 1)
  }

   const decreaseByOne = () => {
    console.log('decreasing, value before', counter)
    setCounter(counter - 1)
   }
  
  
   const setToZero = () =>{
        console.log('resetting to zero, value before', counter)

    setCounter(0)
   } 

  return (
    <div>
      <Display counter= {counter}/>

      <Button
        onClick={increaseByOne}
        text='plus'
        />

       <Button
        onClick={setToZero}
        text='zero'
      />   

      <Button
        onClick={decreaseByOne}
        text='minus'
      />   
    </div>
  )
}
  export default App
**/}

  



