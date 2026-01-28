import { useState } from "react"

export default function Card({num, title, text}) {
    const [active, setActive] = useState()
    
  return (
    <div className='rounded-[20px]'>
        <h2 className="text-[116px] text-[#8491A0]">{num.toString().padStart(2, "0")}</h2>
        <h2 className="my-5.5 text-[24px] font-bold">
            <span className={
                num % 3 === 1 ? 'text-[#3CC74E]' 
                : num % 3 === 2 ? 'text-[#609BFF]' 
                : 'text-[#E95D90]'}
            >
                {title.split(' ').slice(0,1)}
            </span>{' '}
            {title.split(' ').slice(1).join(' ')}
        </h2>
        <p>{text}</p>
        <button onClick={() => setActive(!active)}>Click</button>
        <svg width="16" height="13" viewBox="0 0 16 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 0C0.334375 0 0 0.334375 0 0.75V2.25C0 2.66563 0.334375 3 0.75 3H2.25C2.66563 3 3 2.66563 3 2.25V0.75C3 0.334375 2.66563 0 2.25 0H0.75ZM5.5 0.5C4.94688 0.5 4.5 0.946875 4.5 1.5C4.5 2.05312 4.94688 2.5 5.5 2.5H14.5C15.0531 2.5 15.5 2.05312 15.5 1.5C15.5 0.946875 15.0531 0.5 14.5 0.5H5.5ZM5.5 5.5C4.94688 5.5 4.5 5.94688 4.5 6.5C4.5 7.05312 4.94688 7.5 5.5 7.5H14.5C15.0531 7.5 15.5 7.05312 15.5 6.5C15.5 5.94688 15.0531 5.5 14.5 5.5H5.5ZM5.5 10.5C4.94688 10.5 4.5 10.9469 4.5 11.5C4.5 12.0531 4.94688 12.5 5.5 12.5H14.5C15.0531 12.5 15.5 12.0531 15.5 11.5C15.5 10.9469 15.0531 10.5 14.5 10.5H5.5ZM0 5.75V7.25C0 7.66563 0.334375 8 0.75 8H2.25C2.66563 8 3 7.66563 3 7.25V5.75C3 5.33437 2.66563 5 2.25 5H0.75C0.334375 5 0 5.33437 0 5.75ZM0.75 10C0.334375 10 0 10.3344 0 10.75V12.25C0 12.6656 0.334375 13 0.75 13H2.25C2.66563 13 3 12.6656 3 12.25V10.75C3 10.3344 2.66563 10 2.25 10H0.75Z" fill="white"/>
</svg>
    </div>
  )
}





















// const Card = () => {
//   return (
//     <section className="bg-black text-white py-20">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Header */}
//         <p className="text-sm tracking-widest text-gray-400 uppercase">
//           Work Experience
//         </p>

//         <h2 className="mt-4 text-4xl md:text-5xl font-bold max-w-2xl">
//           Companies I have worked for in the past
//         </h2>

//         {/* Cards */}
//         <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          
//           {/* Card 01 */}
//           <div>
//             <span className="text-7xl font-bold text-gray-700">01</span>
//             <h3 className="mt-4 text-lg font-semibold">
//               <span className="text-green-400">Google</span>, Interaction Designer
//             </h3>
//             <p className="mt-3 text-gray-400 text-sm leading-relaxed">
//               I currently am the lead designer on the interaction design team
//               for Google Play.
//             </p>
//           </div>

//           {/* Card 02 */}
//           <div>
//             <span className="text-7xl font-bold text-gray-700">02</span>
//             <h3 className="mt-4 text-lg font-semibold">
//               <span className="text-blue-400">Facebook</span>, Product Designer
//             </h3>
//             <p className="mt-3 text-gray-400 text-sm leading-relaxed">
//               I've worked on a wide variety of internal tools for Facebook over
//               the past 6 years.
//             </p>
//           </div>

//           {/* Card 03 */}
//           <div>
//             <span className="text-7xl font-bold text-gray-700">03</span>
//             <h3 className="mt-4 text-lg font-semibold">
//               <span className="text-pink-400">Dribbble</span>, Graphic Designer
//             </h3>
//             <p className="mt-3 text-gray-400 text-sm leading-relaxed">
//               I started my design career with Dribbble. I was in charge of
//               creating illustrations for the platform.
//             </p>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default Card ;
