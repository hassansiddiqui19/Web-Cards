import React from 'react'
import {Bookmark} from 'lucide-react'
const Card = (props) => {
 console.log(props)
  return (
      <div className="w-[400px]  bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl m-5 transition duration-300 ">
  
  {/* Top Section */} 
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <img
        className="h-14 w-14 rounded-full border p-2 object-contain"
        src={props.logo}
        alt="Amazon"
      />
      <div>
        <h3 className="font-semibold text-lg text-gray-800">{props.companyName}</h3>
        <p className="text-sm text-gray-400">{props.posted}</p>
      </div>
    </div>

    <button className="flex items-center gap-1 px-3 py-2 rounded-lg border text-sm text-gray-700 hover:bg-gray-100 transition">
      Save <Bookmark size={14} />
    </button>
  </div>

  {/* Job Info */}
  <div className="mt-5">
    <h2 className="text-2xl font-bold text-gray-900">{props.post}</h2>

    <div className="flex gap-3 mt-4">
      <span className="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full">
        {props.tag1}
      </span>
      <span className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
        {props.tag2}
      </span>
    </div>
  </div>

  {/* Bottom Section */}
  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
    <div>
      <h3 className="text-lg font-bold text-gray-900">{props.pay}</h3>
      <p className="text-sm text-gray-500">{props.location}</p>
    </div>

    <button className="px-5 py-3 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition">
      Apply Now
    </button>
  </div>
</div>
    
 
  )
}

export default Card
