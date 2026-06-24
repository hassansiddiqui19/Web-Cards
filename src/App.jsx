import React from "react";

import Card from './components/Card'
const App =()=>{
  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    company: "Google",
    posted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$25/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    company: "Microsoft",
    posted: "5 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$40/hr",
    location: "Lahore, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    posted: "1 week ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$45/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    company: "Netflix",
    posted: "3 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$30/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/facebook.com",
    company: "Meta",
    posted: "6 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$28/hr",
    location: "Islamabad, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    company: "Apple",
    posted: "4 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$50/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    company: "Tesla",
    posted: "2 weeks ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$55/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/spotify.com",
    company: "Spotify",
    posted: "1 day ago",
    post: "Mobile App Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$35/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/uber.com",
    company: "Uber",
    posted: "3 days ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$22/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/airbnb.com",
    company: "Airbnb",
    posted: "1 week ago",
    post: "Product Manager",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$48/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/oracle.com",
    company: "Oracle",
    posted: "5 days ago",
    post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$38/hr",
    location: "Lahore, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/samsung.com",
    company: "Samsung",
    posted: "2 days ago",
    post: "Android Developer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$27/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/intel.com",
    company: "Intel",
    posted: "4 days ago",
    post: "Hardware Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$52/hr",
    location: "Islamabad, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    company: "Adobe",
    posted: "6 days ago",
    post: "Graphic Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$29/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/paypal.com",
    company: "PayPal",
    posted: "3 days ago",
    post: "Security Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$47/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/shopify.com",
    company: "Shopify",
    posted: "1 week ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$36/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/slack.com",
    company: "Slack",
    posted: "2 days ago",
    post: "QA Engineer",
    tag1: "Part Time",
    tag2: "Junior",
    pay: "$24/hr",
    location: "Karachi, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/dropbox.com",
    company: "Dropbox",
    posted: "5 days ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$44/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/zoom.us",
    company: "Zoom",
    posted: "3 days ago",
    post: "Network Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$37/hr",
    location: "Lahore, Pakistan"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    company: "IBM",
    posted: "1 week ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$60/hr",
    location: "Karachi, Pakistan"
  }
];

// export default jobOpenings;
console.log("hi")
console.log(jobOpenings)  
return(
        <div className="h-100vh w-100% flex flex-wrap  bg-gray-900">
{jobOpenings.map(function(elem,idx){
  return <div key={idx}> <Card 
  companyName={elem.company}
  logo={elem.brandLogo}
  posted={elem.posted}
  post={elem.post}
  tag1={elem.tag1}
  tag2={elem.tag2}
  pay={elem.pay}
  location={elem.location}/>
</div>})}
   </div>
  )
  }

export default App
 