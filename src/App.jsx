
import './App.css'
import AnimatedBg from './components/AnimateBg.jsx'
import ClearButton from './components/ClearButton.jsx'
import Header from './components/Header.jsx'
import Input from './components/Input.jsx'
import Notification from './components/Notification.jsx'
import StatsGrid from './components/StatsGrid.jsx'
import TodoList from './components/TodoList.jsx'

function App() {

  return (
    <>
    <div className='min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 p-3 sm:p-6 relative overflow-hidden'>
      <AnimatedBg/>

      <Notification/>

      <Header/>

      <div className='max-w-3xl mx-auto relative z-10'>

        <StatsGrid/>

        <Input/>

        <TodoList/>

        <ClearButton/>
      </div>
    </div>

    </>
  )
}

export default App
