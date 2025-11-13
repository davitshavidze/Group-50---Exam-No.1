import { useState, useEffect } from "react";
function App() {
  const [day, setDay] = useState("--");
  const [month, setMonth] = useState("--");
  const [year, setYear] = useState("--");

  const [dayInp, setDayInp] = useState("");
  const [monthInp, setMonthInp] = useState("");
  const [yearInp, setYearInp] = useState("");

  let render = false;
  let renderYearNot = false;
  let renderMonthNot = false;
  let renderDaysNot = false;

  function handleSubmit(e) {
    e.preventDefault();
    render = true;
    calculator();
  }

  function calculator() {
    const today = new Date();

    let year = today.getFullYear();
    let month = today.getMonth();
    let day = today.getDay();

    let calcYear = year - yearInp;
    let calcMonth = month - monthInp;
    let calcDay = day - dayInp;

    if (calcMonth < 0) {
      calcMonth = 12 + calcMonth;
      calcYear = calcYear - 1;
    }

    if (calcDay < 0) {
      calcDay = 30 + calcDay;
      calcMonth = month - 1;
    }

    if(calcYear < 0){
      setDay("--");
      setMonth("--");
      setYear("--");
    }

    if (render) {
      if (calcYear < 0) {
        setDay("--");
        setMonth("--");
        setYear("--");
      }

      setDay(calcDay);
      setMonth(calcMonth);
      setYear(calcYear);
    }
  }

  useEffect(() => {
    calculator();
  }, []);

  return (
    <>
      <main className="w-full h-screen flex flex-col justify-center items-center bg-[#F0F0F0]">
        <div className="bg-[#FFFFFF] p-10 rounded-br-[30%] rounded-2xl flex flex-col gap-2">
          <form className="flex flex-row gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="tracking-[3px] opacity-75 font-semibold">DAY</h2>
              <input
                type="text"
                className="border border-gray-300 rounded-[7px] w-[140px] h-[50px] placeholder:text-3xl placeholder:font-bold placeholder:px-4 py-8 text-3xl "
                placeholder="DD"
                value={dayInp}
                onChange={(e) => {
                  setDayInp(e.target.value);
                }}
                maxLength={2}
              />
              <span className={renderDaysNot ? `visible` : `hidden`}>Must be a valid day</span>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="tracking-[3px] opacity-75 font-semibold">MONTH</h2>
              <input
                type="text"
                className="border border-gray-300 rounded-[7px] w-[140px] h-[50px] placeholder:text-3xl placeholder:font-bold placeholder:px-4 py-8 text-3xl"
                placeholder="MM"
                value={monthInp}
                onChange={(e) => {
                  setMonthInp(e.target.value);
                }}
                maxLength={2}
              />
              <span className={renderMonthNot ? `visible text-red-500` : `hidden`}>Must be a valid month</span>
            </div>

            <div className="flex flex-col gap-2 mr-44">
              <h2 className="tracking-[3px] opacity-75 font-semibold">YEAR</h2>
              <input
                type="text"
                className="border border-gray-300 rounded-[7px] w-[140px] h-[50px] placeholder:text-3xl placeholder:font-bold placeholder:px-3 py-8 text-3xl"
                placeholder="YYYY"
                value={yearInp}
                onChange={(e) => {
                  setYearInp(e.target.value);
                }}
                maxLength={4}
              />
              <span className={renderYearNot ? `visible` : `hidden`}>
                Must be a valid year
              </span>
            </div>
          </form>

          <div className="mt-3 flex justify-between">
            <div className="mt-10 opacity-30 w-full h-0.5 bg-black"></div>
            <div className=" bg-[#854EF7] w-20 h-[75px] rounded-full flex flex-col justify-center items-center cursor-pointer">
              <img
                src="./assets/images/icon-arrow.svg"
                alt="dont work"
                className="w-8 h-8"
                onClick={handleSubmit}
              />
            </div>
          </div>

          <div className="text-9xl font-bold">
            <div className="flex">
              <span className="mr-5 text-[#864DFF] italic">{year}</span>
              <p className="italic">years</p>
            </div>
            <div className="flex">
              <span className="mr-5 text-[#864DFF] italic">{month}</span>
              <p className="italic">months</p>
            </div>
            <div className="flex">
              <span className="mr-5 text-[#864DFF] italic">{day}</span>
              <p className="italic">days</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
