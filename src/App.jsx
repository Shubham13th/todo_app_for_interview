import React, { useState } from 'react'

const App = () => {

  const [tasks, setTasks] = useState('');
  const [taskList, setTaskList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // submit handler for form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tasks.trim()) return; // Don't add empty tasks

    if (editIndex !== null) {
      const updatedTasks = [...taskList];
      updatedTasks[editIndex] = tasks;

      setTaskList(updatedTasks);
      setEditIndex(null);
    } else {
      setTaskList([...taskList, tasks]);
    }

    setTasks('');
  }

  // delete handler for task
  const handleDelete = (index) => {
    const newListTask = taskList.filter((task, i) => i !== index);
    setTaskList(newListTask);
    // Reset edit state if deleting the item currently being edited
    if(index === editIndex) {
        setEditIndex(null);
        setTasks('');
    }
  }

  const handleEdit = (index) => {
    setTasks(taskList[index]);
    setEditIndex(index);
  }

  // Common glassmorphism classes
  const glassPanel = "bg-white/30 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl";
  const glassInput = "flex-1 bg-white/20 border border-white/10 px-6 py-4 rounded-xl text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 transition";

  return (
    // MAIN BACKGROUND DESIGN: Complex mesh gradient with a subtle grid pattern
    <main className='min-h-screen w-full flex flex-col items-center justify-start p-8 antialiased relative overflow-hidden'
      style={{
        backgroundColor: '#4158D0',
        backgroundImage: `
          linear-gradient(43deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%),
          url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg stroke='%23ffffff' stroke-width='0.5' stroke-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-2v2h2v4h2v-4h4v-2h-4zm0-30V0h-2v4h-2v2h2v4h2V6h4V4h-4zM6 34v-4H4v4H2v2h2v4h2v-4h4v-2H6zM6 4V0H4v4H2v2h2v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
        `
      }}
    >
        {/* Dynamic decorative blobs behind the glass (optional for depth) */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-pulse animation-delay-2000"></div>

      <div className='w-full max-w-2xl z-10'>
        <h1 className='text-6xl font-extrabold text-white text-center mt-12 mb-16 tracking-tighter drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]'>
          Todo <span className='text-pink-200'>App</span>
        </h1>
        
        {/* Input Form Glass Container */}
        <div className={`${glassPanel} p-6 mb-12`}>
          <form onSubmit={handleSubmit} className='flex flex-col sm:flex-row gap-4'>
            <input 
                type='text' 
                value={tasks} 
                onChange={(e) => setTasks(e.target.value)} 
                placeholder='What needs doing?' 
                className={glassInput}
            />
            <button 
                className={`px-8 py-4 ${editIndex !== null ? 'bg-amber-500' : 'bg-pink-500'} text-white font-bold rounded-xl shadow-lg shadow-pink-500/30 hover:scale-105 active:scale-95 transition duration-300 sm:w-auto w-full`} 
                type='submit'
            >
              {editIndex !== null ? 'Update Task' : 'Add Task'}
            </button>
          </form>
        </div>

        {/* Task List Glass Container */}
        <div className={`${glassPanel} p-8`}>
          <h2 className='text-3xl font-bold text-white mb-8 tracking-tight'>Your Tasks</h2>
          <ul className='space-y-6'>
            {taskList.length > 0 ? taskList.map((task, index) => (
              <div 
                key={index} 
                className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-white/10 rounded-2xl border border-white/5 hover:bg-white/20 transition-all duration-300 gap-4"
              >
                <li className='list-none text-xl text-white font-medium break-all md:pr-4'>{task}</li>
                
                <div className="flex gap-3 shrink-0">
                  <button 
                    onClick={() => handleEdit(index)} 
                    className="px-5 py-2.5 bg-sky-500/20 text-sky-200 border border-sky-300/30 rounded-xl hover:bg-sky-500 hover:text-white transition duration-200 active:scale-90"
                  >
                    Edit
                  </button>

                  <button 
                    onClick={() => handleDelete(index)} 
                    className="px-5 py-2.5 bg-red-500/20 text-red-200 border border-red-300/30 rounded-xl hover:bg-red-500 hover:text-white transition duration-200 active:scale-90"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )) : (
              <div className='text-center py-12 border-2 border-dashed border-white/20 rounded-2xl'>
                <p className='text-xl text-white/70 font-medium'>No tasks to display yet.</p>
                <p className='text-white/50 mt-2'>Add something above to get started!</p>
              </div>
            )}
          </ul>
        </div>
      </div>
    </main>
  )
}

export default App