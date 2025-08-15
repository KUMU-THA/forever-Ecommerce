import React from 'react'

const NewsLetterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault()
    // Add subscription logic here (e.g., API call)
    alert('Thank you for subscribing!')
  }

  return (
    <div className="text-center py-10 bg-gray-50">
      <p className="text-2xl font-medium text-gray-800">
        Subscribe Now & Get 20% Off
      </p>
      <p className="text-gray-500 mt-2">
        Join our newsletter for updates, exclusive offers, and more.
      </p>
      <form 
        onSubmit={onSubmitHandler} 
        className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border border-gray-300 rounded-lg overflow-hidden"
      >
        <input 
          className="w-full sm:flex-1 px-3 py-2 outline-none" 
          type="email" 
          placeholder="Enter your email" 
          required 
        />
        <button 
          type="submit" 
          className="bg-black text-white text-sm px-6 py-2 sm:px-10 sm:py-4 hover:bg-gray-800 transition"
        >
          SUBSCRIBE
        </button>
      </form>
    </div>
  )
}

export default NewsLetterBox
