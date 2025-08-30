import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const Wallet = () => {
  const MONTHLY_SALARY = 5203000;
  const [earned, setEarned] = useState(0);
  const [spent, setSpent] = useState(1006700);
  const [balance, setBalance] = useState(13970.1);
  const [totalBalance, setTotalBalance] = useState(27832.4);

  const data = [
    { month: "Jan", balance: 20000 },
    { month: "Feb", balance: 22000 },
    { month: "Mar", balance: 24000 },
    { month: "Apr", balance: 26000 },
    { month: "May", balance: 25000 },
    { month: "Jun", balance: 27000 },
    { month: "Jul", balance: 28000 },
    { month: "Aug", balance: 26000 },
    { month: "Sep", balance: 26130.1 },
    { month: "Oct", balance: 25500 },
    { month: "Nov", balance: 27000 },
  ];

  useEffect(() => {
    const authTime = localStorage.getItem("authTime");
    if (!authTime) return;

    const startTime = new Date(parseInt(authTime, 10));
    const secondsInMonth = 30 * 24 * 60 * 60;

    const updateEarnings = () => {
      const now = new Date();
      const secondsWorked = (now - startTime) / 1000;
      const earnedMoney = (secondsWorked / secondsInMonth) * MONTHLY_SALARY;
      setEarned(earnedMoney);
    };

    updateEarnings();
    const interval = setInterval(updateEarnings, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Good to see you, Hanna! 👋</h1>
        <div className="flex gap-4">
          <select className="px-4 py-2 rounded-lg border">
            <option>Last Week</option>
            <option>Last Month</option>
          </select>
          <button className="px-4 py-2 rounded-lg bg-white shadow">
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-bold mb-2">Income</h2>
              <p className="text-2xl font-semibold text-green-600">
                +{earned.toLocaleString("uz-UZ")} so'm
              </p>
              <p className="text-sm text-green-500 mt-1">+2.4%</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-bold mb-2">Outcome</h2>
              <p className="text-2xl font-semibold text-red-500">
                -{spent.toLocaleString("uz-UZ")} so'm
              </p>
              <p className="text-sm text-red-500 mt-1">-1.2%</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold">November 2023</h2>
                <p className="text-sm text-gray-500">Week 2</p>
              </div>
              <button className="px-3 py-1 border rounded-lg text-sm">
                By Week
              </button>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={data}>
                <XAxis dataKey="month" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="text-center mt-4">
              <h3 className="text-lg font-bold">Your Balance</h3>
              <p className="text-2xl font-semibold">
                ${totalBalance.toLocaleString()}
              </p>
              <p className="text-green-600 text-sm">5.2% ⬆</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-blue-500 text-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-bold mb-2">My Cards</h2>
            <p className="text-2xl font-semibold">
              ${balance.toLocaleString()}
            </p>
            <p className="text-sm">Bryan Hazel • 30/10</p>
            <div className="flex gap-2 mt-4">
              <button className="bg-white text-blue-500 px-3 py-1 rounded-lg text-sm">
                Show
              </button>
              <button className="bg-white text-blue-500 px-3 py-1 rounded-lg text-sm">
                Freeze
              </button>
              <button className="bg-white text-blue-500 px-3 py-1 rounded-lg text-sm">
                Settings
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-bold mb-2">My Wallets</h2>
            <div className="flex gap-4">
              <div className="bg-blue-100 p-4 rounded-xl text-center w-full">
                House
              </div>
              <div className="bg-green-100 p-4 rounded-xl text-center w-full">
                Japan
              </div>
              <div className="bg-yellow-100 p-4 rounded-xl text-center w-full">
                M3
              </div>
              <div className="bg-red-100 p-4 rounded-xl text-center w-full">
                New Car
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-bold mb-2">Quick Transfer</h2>
            <div className="flex gap-4">
              {["Robert", "Anton", "Jake", "Chris", "Rachel"].map((name) => (
                <div
                  key={name}
                  className="bg-gray-200 p-4 rounded-full w-16 h-16 flex items-center justify-center"
                >
                  {name[0]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
