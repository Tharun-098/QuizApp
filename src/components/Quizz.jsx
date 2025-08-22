import React, { useEffect, useRef, useState } from 'react'
import data from '../data/data'
function Quiz() {
    const [index,setIndex]=useState(0)
    const [question,setQuestion]=useState(data[index])
    const [lock,setLock]=useState(false)
    const [score,setScore]=useState(0)
    const [result,setResult]=useState(false)
    let option1=useRef(null)
    let option2=useRef(null)
    let option3=useRef(null)
    let option4=useRef(null)
    let option_arr=[option1,option2,option3,option4]
    const handleCheck=(e,ans)=>{
        if(lock==false){
        if(question.ans===ans){
            e.target.classList.add('correct')
            setLock(true)
            setScore(prev=>prev+1)
        }
        else{
            e.target.classList.add('wrong')
            setLock(true)
            option_arr[question.ans-1].current.classList.add('correct')
        }
    }
}
const changeQuestion=()=>{
    if(lock==true){
      if(index===data.length-1){
        setResult(true)
        return 0 
      }
    const newIndex=index+1 
    setIndex(newIndex)
    setQuestion(data[newIndex])
    setLock(false)
    option_arr.map((option)=>{
      option.current.classList.remove('wrong')
      option.current.classList.remove('correct')
      return null
    })
}}
const reset=()=>{
  setIndex(0)
  setQuestion(data[index])
  setResult(false)
  setScore(0)
  setLock(false)
}
  return (
    <div className="Quiz">
      <h1>Quiz App</h1>
      <hr />
      {result?<></>:<>
      <h2>{index+1}.{question.question}</h2>
      <ul>
        <li ref={option1} onClick={(e)=>handleCheck(e,1)}>{question.option1}</li>
        <li ref={option2} onClick={(e)=>handleCheck(e,2)}>{question.option2}</li>
        <li ref={option3} onClick={(e)=>handleCheck(e,3)}>{question.option3}</li>
        <li ref={option4} onClick={(e)=>handleCheck(e,4)}>{question.option4}</li>
      </ul>
      <button onClick={changeQuestion}>Next</button>
      <div className="indexname">{index+1} of {data.length} questions</div>
      </>}
      {result?<>
      <h2>You Scored {score} of {data.length} of questions</h2>
      <button onClick={reset}>Reset</button>
      </>:<></>}
      </div>
  )
}
export default Quiz