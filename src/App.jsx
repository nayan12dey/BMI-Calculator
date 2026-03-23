
import { useState } from 'react'
import './App.css'

function App() {

  // making state of our application
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(" ");
  const [message, setMessage] = useState(" ");

  // Logic
  const calcBmi = (event) => {
    event.preventDefault();

    if (!weight || !height) {
      alert("Please Enter Your Valid Weight and Height")
    }
    else {
      const bmi = (weight / (height * height) * 703);
      setBmi(bmi.toFixed(2));

      if (bmi < 25) {
        setMessage("You are Underweight");
      }
      else if (bmi >= 25 && bmi < 30) {
        setMessage("You are Healthy Weight Person")
      }
      else {
        setMessage("You are Overweight")
      }
    }
  }

  const reload = () => {
    setWeight("");
    setHeight("")
    setBmi("");
    setMessage("");
  }


  return (
    <>
      <div className='min-h-screen flex justify-center items-center background p-4'>
        <div className="card w-full max-w-md bg-base-100 shadow-xl p-6 sm:p-4 background">
          <h1 className='text-3xl font-bold text-center mb-6'>BMI Calculator</h1>
          <form onSubmit={calcBmi} className='space-y-4'>
            <div>
              <label className='block mb-2 font-bold'>Weight (lbs):</label>
              <input type="text" placeholder='Enter Your Weight' value={weight} className='input input-neutral w-full bg-white' onChange={(event) => setWeight(event.target.value)} />
            </div>

            <div>
              <label className='block mb-2 font-bold'>Height (in):</label>
              <input type="text" placeholder='Enter Your Height' value={height} className='input input-neutral w-full bg-white' onChange={(event) => setHeight(event.target.value)} />
            </div>

            <div className='flex flex-col gap-2'>
              <button className='btn btn-primary w-full' type='submit'>Submit</button>
              <button className='btn btn-outline btn-secondary w-full' type="button" onClick={reload}>Reload</button>
            </div>

            <div className='text-center mt-6'>
              <h3 className='text-xl font-semibold'>Your BMI is: {bmi}</h3>
              <p className='mt-2 text-lg text-primary'>{message}</p>
            </div>
          </form>
        </div>
      </div>
    </>

  )
}

export default App
