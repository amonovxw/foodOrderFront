import React, { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date()); //noaniq sana
  const [selectedDate, setSelectedDate] = useState(new Date()); //tanlangan sana

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1)); //orqaga otkazish 
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1)); // keyingi oyni otkazish 

  //if the user wannna know today in this function help to you 
  const handleToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded-xl shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <div className="flex gap-2 items-center">
          <button
            onClick={handlePrevMonth}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
          >
            <ChevronLeftIcon className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={handleToday}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg shadow hover:from-blue-600 hover:to-indigo-600 transition"
          >
            Today
          </button>
          <button
            onClick={handleNextMonth}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
          >
            <ChevronRightIcon className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center font-semibold mb-2 text-gray-600">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isSelected = isSameDay(day, selectedDate);

          return (
            <div
              key={day.toString()}
              className={`
                flex items-center justify-center p-3 rounded-lg cursor-pointer
                transition transform hover:scale-105
                ${
                  isSelected
                    ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
                    : isCurrentMonth
                    ? "bg-gray-50 hover:bg-gray-100 text-gray-800"
                    : "bg-gray-50 opacity-40 text-gray-500"
                }
              `}
              onClick={() => setSelectedDate(day)}
            >
              {format(day, "d")}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
