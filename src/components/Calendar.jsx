import React, { useEffect, useState } from "react";

const Calendar = ({ onDateSelect }) => {
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [selfDestroy, setSelfDestroy] = useState(false);

    const monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const getDaysInMonth = (month, year) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const startDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);

    const prevMonth = (e) => {
        e.preventDefault();
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = (e) => {
        e.preventDefault();
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const handleDayClick = (day, isCurrentMonth) => {
        if (!isCurrentMonth) return;
        const date = `${day} ${monthNames[currentMonth]}, ${currentYear}`;
        onDateSelect(date);
    };

    const renderDays = () => {
        const days = [];

        const prevMonthDays = getDaysInMonth(
            currentMonth === 0 ? 11 : currentMonth - 1,
            currentMonth === 0 ? currentYear - 1 : currentYear
        );

        const totalCells = 6 * 7; // 6 weeks × 7 days

        for (let i = 0; i < totalCells; i++) {
            let dayNum = "";
            let isCurrentMonth = true;

            if (i < startDayOfWeek) {
                // days from prev month
                dayNum = prevMonthDays - startDayOfWeek + i + 1;
                isCurrentMonth = false;
            } else if (i >= startDayOfWeek + daysInMonth) {
                // days from next month
                dayNum = i - (startDayOfWeek + daysInMonth) + 1;
                isCurrentMonth = false;
            } else {
                // current month days
                dayNum = i - startDayOfWeek + 1;
            }

            days.push(
                <div
                    key={i}
                    onClick={() => handleDayClick(dayNum, isCurrentMonth)}
                    className={`p-2 w-8 h-8 text-center cursor-pointer rounded
            ${isCurrentMonth ? "hover:bg-blue-200" : "text-gray-400"}
          `}
                >
                    {dayNum}
                </div>
            );
        }

        return days;
    };

    useEffect(()=> {
        document.addEventListener("click", (e)=> {
            if(!e.target.closest(".calendar")){
                setSelfDestroy(true);
            }
        })
    })
    if(selfDestroy){
        return ""
    }

    return (
        
        <div className="p-4 max-w-sm mx-auto border border-gray-300 rounded shadow absolute top-0 left-0 -translate-y-full bg-[#FDFFED] min-w-68">
            <div className="flex justify-between items-center mb-2">
                <button onClick={prevMonth}>&lt;</button>
                <h2>
                    {monthNames[currentMonth]} {currentYear}
                </h2>
                <button onClick={nextMonth}>&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-sm">
                <div className="font-bold">Su</div>
                <div className="font-bold">Mo</div>
                <div className="font-bold">Tu</div>
                <div className="font-bold">We</div>
                <div className="font-bold">Th</div>
                <div className="font-bold">Fr</div>
                <div className="font-bold">Sa</div>
                {renderDays()}
            </div>
        </div>
    );
};

export default Calendar;
