import React from 'react'
import ThreeScene from './ThreeScene'
import LocomotiveScroll from 'locomotive-scroll';

const locomotiveScroll = new LocomotiveScroll();


const App = () => {
  return (
    <>
       <ThreeScene />

       <div className='main w-full   font-[Helvetica_Now_Display]'>

        <div className='landing relative'>

        <div className='nav absolute top-0 left-0 flex justify-between items-center w-full px-4 py-4'>

          <a className='font-bold text-lg tracking-tight' href="#">zajno</a>
          <a className='font-bold text-lg tracking-tight' href="#">digital studio</a>

          <div className='flex flex-col ml-10'>
              <a className='font-bold text-lg tracking-tight' href="#">studio</a>
              <a className='font-bold text-lg tracking-tight' href="#">contact</a>
              <a className='font-bold text-lg tracking-tight' href="#">work</a>
          </div>

          <div>
              <a className='font-bold text-lg tracking-tight' href="#">EN</a>
              <a className='font-bold text-lg tracking-tight' href="#">HR</a>
          </div>

          <a className='font-bold text-lg tracking-tight' href="#">los angeles, ca</a>

        </div>

        <div className='branding'>
            <img src='./zajno.png' alt="" />
        </div>

        </div>

         <div className='video relative w-full h-[80vh] overflow-hidden'>
            <button className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-4 bg-white rounded-full'>watch it</button>
            <img
              className='absolute top-0 left-0 w-full h-full object-cover object-top'
              src="./vid.jpg"
              alt=""
            />
         </div>

         <div className='work flex items-start px-4 py-5 '>

            <div className='part1 w-[20%] py-10 flex items-end  '>

              <h3 className='text-2xl font-bold'>work</h3>

                <svg id="_s" width="22" height="22" viewBox="0 0 18 30">
              <polygon fill="#1A1A1A" points="14,7 14,15.923 2.976,4.899 0.148,7.728 11.42,19 2,19 2,23 14,23 18,23 18,19 18,7"></polygon>
            </svg>

            </div>
            <div className='part2 w-[80%] py-10 '>

              <div className='flex justify-between'>
                <p className='font-bold text-lg w-1/3 '>At Zajno, we know your time is precious, and that’s why we prioritize simplicity and efficiency. Our team has the expertise and creativity to handle everything from research and planning to custom design and development, freeing you from the burden of micromanagement.</p>

              <p className='font-bold text-lg'>
                2015-25
              </p>
              </div>

              <div className='projects mt-20'>

                <div className='project flex mt-4 item-start justify-between border-t-2 pt-4 border-black'>

                  <h4 className='font-bold text-xl'>01</h4>
                  <h1 className='font-bold text-xl w-[15rem]'>Design & development of the website’s 3 pages</h1> 

                  <div>
                    <h3 className='font-bold text-xl text-orange-600'>Branding</h3>
                    <h3 className='font-bold text-xl'>UI/UX</h3>
                  </div>

                  <div className='imagediv w-[170px] '>
                    <img src="./1.jpg" alt="" />
                  </div>

                </div>

                <div className='project flex mt-4 item-start justify-between border-t-2 pt-4 border-black'>

                  <h4 className='font-bold text-xl'>02</h4>
                  <h1 className='font-bold text-xl w-[15rem]'>Design & development of the website’s 3 pages</h1> 

                  <div>
                    <h3 className='font-bold text-xl text-orange-600'>Branding</h3>
                    <h3 className='font-bold text-xl'>UI/UX</h3>
                  </div>

                  <div className='imagediv w-[170px] '>
                    <img src="./2.jpg" alt="" />
                  </div>

                </div>

                <div className='project flex mt-4 item-start justify-between border-t-2 pt-4 border-black'>

                  <h4 className='font-bold text-xl'>03</h4>
                  <h1 className='font-bold text-xl w-[15rem]'>Design & development of the website’s 3 pages</h1> 

                  <div>
                    <h3 className='font-bold text-xl text-orange-600'>Branding</h3>
                    <h3 className='font-bold text-xl'>UI/UX</h3>
                  </div>

                  <div className='imagediv w-[170px] '>
                    <img src="./3.jpg" alt="" />
                  </div>

                </div>


              </div>

              
            </div>
         </div>

         <div className='studio px-4 py-5'>

          <div className='flex items-start'>
            <div className='flex w-[20%] items-end gap-4'>
              <h1 className='text-2xl font-bold'>studio</h1>
              <svg id="_s" width="22" height="22" viewBox="0 0 18 30">
              <polygon fill="#1A1A1A" points="14,7 14,15.923 2.976,4.899 0.148,7.728 11.42,19 2,19 2,23 14,23 18,23 18,19 18,7"></polygon>
            </svg>
            </div>
            <p className='w-1/4 font-bold text-3xl'>We're a digital design studio that's all about breaking the mold! We don't do boring websites or ordinary apps - we specialize in crafting the wildest, most unconventional digital experiences out there.</p>
          </div>

          <div className='w-[50%] mt-10'>
            <img src="./4.jpg" alt="" />
          </div>
            

         </div>

         <div className='sevenonefive select-none relative w-full h-[80vh] mt-32 overflow-hidden '>

          <div className='w-full  flex items-start justify-between absolute top-0 left-0 z-[99999] px-10'>

            <div className='w-55 '>
              <img className='w-full' src="./5.jpg" alt="" />

            </div>

            <div className='w-55 mt-10'>
              <img className='w-full' src="./6.jpg" alt="" />

            </div>

            <div className='w-55 '>
              <img className='w-full' src="./7.jpg" alt="" />

            </div>

            <div className='w-55 mt-10'>
              <img className='w-full' src="./8.jpg" alt="" />

            </div>

          </div>

            <h1 className='text-[55rem] absolute -bottom-[62%] z-[-2] left-[46%] -translate-x-1/2 leading-none font-bold text-[#FF2928]'>
              715
            </h1>

         </div>

       </div>

    </>
  )
}

export default App



