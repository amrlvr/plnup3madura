import { useState } from 'react'
// import heroImg from './assets/hero.png' // Boleh dihapus jika tidak dipakai
// import reactLogo from './assets/react.svg' // Boleh dihapus jika tidak dipakai
// import viteLogo from './assets/vite.svg' // Boleh dihapus jika tidak dipakai
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Dashboard from './components/Dashboard/Dashboard'
import SpreadsheetTable from './components/Spreadsheet/SpreadsheetTable'

function App() {
  // const [count, setCount] = useState(0) // Tidak dipakai, bisa dihapus

  return (
    <>
      {/* 1. class diganti menjadi className */}
      {/* 2. w-100% diganti menjadi w-full */}
      {/* 3. h-screen diganti min-h-screen agar bisa di-scroll ke bawah */}
      <div className="w-full min-h-screen bg-[#f4f7f9]">
        <Navbar/>
        <Dashboard />
        <div className="w-full px-6 pb-6">
          <SpreadsheetTable />
        </div>
      </div>
    </>
  )
}

export default App