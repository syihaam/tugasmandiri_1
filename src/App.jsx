import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  const calonpeserta = [
    {nama : 'toriq', nilaiujian : 85},
    {nama : 'ziyad', nilaiujian : 60},
    {nama : 'aisyah', nilaiujian : 92},
    {nama : 'fulan', nilaiujian : 70},
    {nama : 'khodijah', nilaiujian : 88}
  ]

  //tugas 1
  const pesertaLulus = calonpeserta.filter(peserta => peserta.nilaiujian >= 80)
  console.log('Peserta yang lulus:', pesertaLulus)

  //tugas 2
  const daftarnamalolos = calonpeserta.map(peserta => peserta.nama)
  console.log('nama peserta:', daftarnamalolos)

  return (
    <>
   
    <h1>Daftar Peserta Ujian</h1>

    </>
  )
}



export default App
