import {useState} from 'react'

const StatisticLine = ({text, value}) => {
 return(
  <div>
    {text} {value}
  </div>
 )
}



const Statistics = ({good,neutral,bad,all,average,positive}) => {
  if (all === 0) {
    return (
      <div>
        <h1>statistics</h1>
       <p>No feedback given</p> 
      </div>
    )
  }
  return (
    <div>
      <h1>statistics</h1>
    <table>
      <tbody>
        <StatisticLine text = 'good' value = {good} />
      <StatisticLine text = 'neutral' value = {neutral} />
      <StatisticLine text = 'bad' value = {bad} />
      <StatisticLine text = 'all' value = {all} />
      <StatisticLine text = 'average' value = {average} />
      <StatisticLine text = 'positive' value = {positive + '%'} />
      </tbody>
    </table>
    </div>
      
  )
}


const Button = ({onClick, text}) => <button onClick= {onClick}> {text}</button>


const App = () => {

  const [good, setGood] =  useState(0)
  const [neutral, setNeutral] =  useState(0)
  const [bad, setBad] =  useState(0)
  

  const handleGoodClicks = () => {
   setGood(good + 1) 
  }

  const handleNeutralClicks = () => {
    setNeutral(neutral + 1)
  }

  const handleBadClicks = () => {
    setBad(bad + 1)
  }

  const all = good + neutral + bad

  const average = all ===0?0: (good *1 + neutral*0 + bad *-1)/ all
  const positive = all ===0?0:(good / all) * 100
  
  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick = {handleGoodClicks}
      text = 'good'
      />
      
      <Button onClick = {handleNeutralClicks}
      text = 'neutral'
      />
      
      <Button onClick = {handleBadClicks}
      text = 'bad'
      />

      <Statistics 
      good={good}
      neutral = {neutral}
      bad = {bad}
      all = {all}
      average = {average}
      positive = {positive}
      />
    </div>
  )
}
export default App
