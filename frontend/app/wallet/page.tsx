"use client";

import React, { useEffect, useState } from "react";
import Card from "@/components/card";
import Card2 from "@/components/card2";
import Section1 from "@/components/section1";
import Section2 from "@/components/section2";
import Table from "@/components/Table";
import RoundedButton from "@/components/RoundedButton";
import TiltedCard from "@/components/TiltedCard";
import DateDisplay from "@/components/DateDisplay";
import SystemLock from "@/components/systemlock";
import GrowthRate from "@/components/GrowthRate";
import MainStocks from "@/components/Mainstock";
import InvestPrompt from "@/components/InvestPrompt";
import CredStack from "@/components/ccstack";
import CardS from "@/components/cards";
import MarketGraph from "@/components/Chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Legend, Tooltip, ResponsiveContainer } from "recharts";
import { Poppins } from 'next/font/google';
import Stack from "@/components/Stack";
import MainDiv from "@/components/maindiv";
import { Plus, ArrowUpCircle,ArrowUp } from "lucide-react";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export default function Wallet() {
  const [user, setUser] = useState<{ name: string; cards: string[]; balance: number }>({
    name: "",
    cards: [],
    balance: 0,
  });
  const [transactions, setTransactions] = useState<any[]>([]);
  const [graphData, setGraphData] = useState<any[]>([]);

type WalletCard = {
  image: string;       
  card_number: string;  
  holder: string;       
  expiry: string;      
};

const [cards, setCards] = useState<WalletCard[]>([]);
  useEffect(() => {
    fetch("http://localhost:5000/api/wallet/user").then(r => r.json()).then(setUser);
    fetch("http://localhost:5000/api/wallet/cards").then(r => r.json()).then(setCards);
  }, []);


  const cardNodes = (cards.length ? cards : [
    { image: "/media/visa.png", card_number: "4509 5689 5867 4527", holder: "Soham Gurav", expiry: "12/26" },
    { image: "/media/visa.png", card_number: "1234 5678 9012 3456", holder: "Soham Gurav", expiry: "10/27" },
  ]).map((c, i) => (
    <TiltedCard
      key={i}
      imageSrc={c.image}
      altText="Card"
      containerHeight="200px"
      containerWidth="320px"
      imageHeight="200px"
      imageWidth="320px"
      rotateAmplitude={12}
      scaleOnHover={0.94}
      showMobileWarning={false}
      showTooltip={false}
      displayOverlayContent={true}
      overlayContent={
        <div className="absolute inset-0 flex flex-col justify-between w-50 p-4 text-white rounded-3xl bg-black/35 backdrop-blur-[2px]">
          <div className="flex flex-row  items-center">
            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-yellow-400/80 to-orange-500/80" />
            <h3 className="wallet-heading-font text-lg">Paisa</h3>
          </div>
          <div className="mt-3">
          <p className="wallet-body-font">{c.card_number}</p>
</div>
          <div className="flex wallet-body-font text-sm ml-0 mt-3">
            <span>{c.holder}</span>
            <span>{c.expiry}</span>
          </div>
        </div>
      }
    />
  ));

  useEffect(() => {
    fetch("http://localhost:5000/api/wallet/user").then(r => r.json()).then(setUser);
    fetch("http://localhost:5000/api/wallet/transactions").then(r => r.json()).then(setTransactions);
    fetch("http://localhost:5000/api/wallet/graph").then(r => r.json()).then(setGraphData);
  }, []);

  return (
    <MainDiv>
     <div className="wallet-body-font w-full flex flex-row items-center justify-between">
  <DateDisplay
    day={new Date().getDate()}
    weekday={new Date().toLocaleDateString("en-US", { weekday: "short" })}
    month={new Date().toLocaleDateString("en-US", { month: "long" })}
  />
  <h1 className="wallet-heading-font text-3xl font-semibold text-white mr-20">Hello, {user.name}</h1>
</div>
<Section1>

      <Section2>
      <Section1>
        <Card2 title="Overview" containerHeight="300px" containerWidth="300px">
          <h3 className="wallet-body-font text-2xl mt-2 mb-2">Available Balance</h3>
          <h1 className="wallet-body-font text-3xl mt-4 mb-2 text-green-400">₹{user.balance}</h1>
          <div className="flex flex-row justify-center gap-3 mt-10">
            <RoundedButton icon={<Plus size={40} />} />
  <RoundedButton icon={<ArrowUp size={40} />} />
          </div>
        </Card2>

        <Card2 title="Cards" containerHeight="300px">
     <div className="w-full flex justify-center">
          <Stack
            items={cardNodes}
            width={320}
            height={200}
            sensitivity={120}
            randomRotation
          />
        </div>
        </Card2>
        <div className="flex flex-row gap-8 items-center justify-center mt-13 w-[300px]">
         <div className="flex flex-col gap-8 items-center justify-center">
      <SystemLock />
    </div>
    </div>
      </Section1>

      <Section1>
         <Card2 title="Monthly Overview" containerHeight="400px" containerWidth="700px">
        <div className="flex flex-col items-center">
          {graphData && graphData.length > 0 ? (
            <BarChart width={600} height={330} data={graphData}>
              

              <defs>
       
                <linearGradient id="goldenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFD700" stopOpacity={1} /> 
                  <stop offset="20%" stopColor="#F5C400" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#FFD700" stopOpacity={0.0} /> 
                </linearGradient>
                
        
                <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={1} />              
                  <stop offset="20%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0.0} />
                </linearGradient>
              </defs>
             
              <XAxis dataKey="month" stroke="#4b5563" />
              <YAxis stroke="#4b5563" />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', border: 'none' }}
                labelStyle={{ fontWeight: 'bold' }}
              />
         
              <Legend 
                wrapperStyle={{ paddingTop: '10px', fontFamily: 'monospace', fontSize: '14px' }}
                iconType="square"
                formatter={(value) => <span style={{ fontFamily: 'monospace', color: '#4b5563' }}>{value.toUpperCase()}</span>}
              />

              <Bar 
                dataKey="expenses" 
                fill="url(#goldenGradient)" 
                radius={[5, 5, 0, 0]}
              />
              <Bar 
                dataKey="savings" 
                fill="url(#savingsGradient)" 
                radius={[5, 5, 0, 0]}
              />

            </BarChart>
          ) : (
            <div className="flex justify-center items-center h-[350px]">
              <p className="text-gray-500">Loading monthly data...</p>
            </div>
          )}
        </div>
      </Card2>

<Card2 title="Bank Statements" containerHeight="400px" containerWidth="400px">

    
    <div className="max-h-100 mask-b-from-25%">
      <Table
        headers={["Name", "Amount", "Date & Time"]}  
        rows={transactions.map((tx) => [
          tx.name,
          `₹${tx.amount.toLocaleString("en-IN")}`,
          new Date(tx.date).toLocaleString(),
        ])}
      />
    </div>
</Card2>


      </Section1>
    </Section2>
    <Section2>
      <Section1>
       <Card2 title="Stocks Overview" containerHeight="300px" containerWidth="330px">
        <p className="wallet-body-font">AAPL</p>
      </Card2>
</Section1>
<Section1>
      <Card2 title="Suggestions" containerHeight="300px" containerWidth="330px">
        <InvestPrompt />
      </Card2>
</Section1>
 
      <Section1 className="justify-center">        <p className="wallet-heading-font font-bold text-5xl text-white mask-b-from-25%">Wallet</p>
</Section1>
 
      

    </Section2>
  
    </Section1>
     
    </MainDiv>
  );
}