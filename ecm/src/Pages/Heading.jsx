import React from 'react'

const Heading = ({ text, heading }) => {
  return (
    <div className="text-center text-4xl py-2 mb-8">
      <span className="text-black font-bold">{text} </span>
      <span className="text-blue-600 font-bold">{heading}</span>
    </div>
  )
}

export default Heading
