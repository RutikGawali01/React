import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useForm } from "react-hook-form"

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()


  async function onSubmit(data){
    // data will be subkmitted after 2 min ( 2000 ms)
    await new Promise((resolve) => setTimeout(resolve , 2000));

    console.log("submitting the form", data)
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor=""> First Name:</label>
        <input 
          className= {errors.firstName ? 'input-error' : ""}
          {...register("firstName", {
            required: true,
            minLength:{value:3, message:'min length atleast 3'},
            maxLength:{value:10 , message:'max lenght atmost 10'}
             })} />
            {errors.firstName && <p className='error-msg'>{errors.firstName.message}</p>}
      </div>
      <br /> 
      <div>
        <label htmlFor="">Middle Name : </label>
        <input {...register("middleName")} />
      </div>
      <br />
      <div>
        <label htmlFor="">Last Name:</label>
        <input {...register("lastName", 
          { 
            pattern: {
              value: /^[A-Za-z]+$/i ,
              message:"last name is not as per the rules"
            }
          })}/>
          {errors.lastName &&  <p className='error-msg'>{errors.lastName.message}</p> }
      </div>
      <br />
      <input type='submit' disabled={isSubmitting} 
      value={isSubmitting ? "Submitting" : "Submit"} />
    </form>
  )
}

export default App
